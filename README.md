# itue301-exam-24DCE033-B

## Practical 5: MongoDB, caching, and parcel notifications

### Run the backend

The backend reads `MONGO_URI`, `JWT_SECRET`, and `PORT` from `backend/.env`.
From the `backend` directory, install dependencies, seed the sample hubs, then start the server:

```powershell
npm install
npm run seed:hubs
npm run dev
```

The hub seeder is safe to rerun. It creates Mumbai and Pune operational hubs and a non-operational Nashik hub.

### Parcel business rules and database errors

Parcel charges are calculated by the API as `round((50 + 20 * weightKg) * serviceMultiplier)`, where the express multiplier is `1.5` and the standard multiplier is `1`. A client-provided `charge` is ignored. Parcel cancellation is allowed only from `booked`; agent status updates advance one step at a time through `booked`, `in-transit`, `out-for-delivery`, and `delivered`.

Database error response observed during local verification:

```text
PATCH /api/v1/parcels/not-an-object-id/cancel
HTTP 400
{"success":false,"message":"Invalid ID"}
```

Validation errors return HTTP 400 with a list of validation messages, and duplicate-key errors return HTTP 409.

### Hub cache response-time evidence

Local response times for sequential `GET /api/v1/hubs` requests; each MISS was followed by a HIT, and an agent PATCH invalidated the cache between pairs. The timings are milliseconds and include the first-request warm-up.

| Request | `X-Cache` | Response time (ms) |
|---|---|---:|
| 1 | MISS | 64.25 |
| 2 | HIT | 11.65 |
| 3 | MISS | 3.63 |
| 4 | HIT | 1.88 |
| 5 | MISS | 4.99 |
| 6 | HIT | 3.90 |
| **Average** | **MISS** | **24.29** |
| **Average** | **HIT** | **5.81** |

The cache hits averaged 5.81 ms versus 24.29 ms for misses, because a hit avoids the MongoDB query; the first miss notably includes cold-start overhead. These local HTTP measurements can be reproduced in Postman against the local API.

### Asynchronous notification evidence

After the parcel is saved, the API responds with HTTP 201 and emits `parcel-booked`; the listener simulates SMS work asynchronously for two seconds. A local booking log showed the 201 request log before the notification completed:

```text
[NOTIFY] start 2026-12-08T09:54:39.913Z trackingId=SP1796723679912260270 destinationCity=Vancouver customerEmail=practical-check-1796723679577@example.invalid
[POST] [/api/v1/parcels] [201] [5ms]
[NOTIFY] done 2026-12-08T09:54:41.926Z trackingId=SP1796723679912260270
```

### Scaling analysis

- With three instances, each `node-cache` is local, so invalidating one does not prevent stale reads from the other instances.
- Replace it with shared Redis caching and shared-key invalidation (or publish invalidations through Redis).
- An in-process `EventEmitter` only reaches listeners on the instance that received the booking, and queued work is lost if that instance exits.
- Replace it with a durable broker or job queue such as RabbitMQ or Kafka; stateless API instances then rely on shared infrastructure rather than process-local memory.