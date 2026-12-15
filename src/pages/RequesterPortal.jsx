import {useState} from 'react'
const requests = [
  {
    id: 'R-557',
    title: 'Projector not turning on',
    status: 'Assigned to Juan',
    body:
      'Projector powers on briefly then shuts off after about 30 seconds.',
    updated: '2 hours ago',
  },
  {
    id: 'R-558',
    title: 'Need extra tables for event',
    status: 'Pending Approval',
    body:
      'Requesting six folding tables for Thursday evening.',
    updated: 'Yesterday',
  },
  {
    id: 'R-559',
    title: 'Broken chair',
    status: 'Completed',
    body:
      'Chair in Room 18 appears unstable.',
    updated: '3 days ago',
  },
]

export default function RequesterPortal({ density, setDensity }) {
  const [sort,setSort]=useState('updated')
  const visible=sort==='status' ? [...requests].sort((a,b)=>a.status.localeCompare(b.status)) : requests
  const complete=requests.filter(row=>row.status==='Completed').length
  return (
    <main className={`requester-page density-${density}`}>

      <section className="requester-header">

        <p>Your Requests</p>

        <h1>
          Request Portal
        </h1>

        <span>
          Preview sample updates. Messaging and submission are unavailable.
        </span>

        <div className="requester-controls">

          <div className="requester-control">

            <label htmlFor="density">
              Density
            </label>

            <select
              id="density" value={density}
              onChange={(e) => setDensity(e.target.value)}
            >
              <option value="comfortable">
                Comfortable
              </option>

              <option value="compact">
                Compact
              </option>

              <option value="dense">
                Dense
              </option>

            </select>

          </div>

          <div className="requester-control">

            <label htmlFor="request-sort">
              Sort
            </label>

            <select id="request-sort" value={sort} onChange={event=>setSort(event.target.value)}>

              <option value="updated">
                Recently Updated
              </option>

              <option value="status">
                Status
              </option>

            </select>

          </div>

        </div>

        

      </section>

      <section className="requester-summary">

        <div>
          <span>Open</span>
          <strong>{requests.length-complete}</strong>
        </div>

        <div>
          <span>Completed</span>
          <strong>{complete}</strong>
        </div>

        <div>
          <span>Waiting</span>
          <strong>{requests.filter(row=>row.status==='Pending Approval').length}</strong>
        </div>

      </section>

      <section className="request-list">

        {visible.map((request) => (

          <article
            key={request.id}
            className="request-row"
          >

            <div className="request-id">
              {request.id}
            </div>

            <div className="request-main">

              <strong>
                {request.title}
              </strong>

              <p>
                {request.body}
              </p>

            </div>

            <div className="request-status">

              <span>
                {request.status}
              </span>

              <small>
                Updated {request.updated}
              </small>

            </div>

            <div className="request-actions">

              <details>
                <summary>View details</summary>
                <p>{request.id} • {request.status} • {request.updated}</p>
                <p>{request.body}</p>
              </details>
              <button disabled>Messaging unavailable</button>
            </div>

          </article>

        ))}

      </section>

    </main>
  )
}