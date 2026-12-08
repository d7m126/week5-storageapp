import './style.css'


document.querySelector('#app').innerHTML = `
   <main class="container">
      <header class="header">
        <h1>Request Tracker</h1>
        <button type="button" id="load-sample-btn">Load sample Data</button>
        <button type="button" id="delete-all-btn">Delete All Data</button>
      </header>

      <div id="app-banner" role="alert" hidden></div>
      <section id="summary-bar" aria-label="Request counts">
        <span>Total: <strong id="count-total">0</strong></span>
        <span>Open: <strong id="count-open">0</strong></span>
        <span>In Progress: <strong id="count-progress">0</strong></span>
        <span>Completed: <strong id="count-completed">0</strong></span>
      </section>

      <form id="request-form" novalidate>
        <h2 id="form-heading">New Request</h2>
        <input type="hidden" name="id" id="request-id" />
        <label >
          Title
          <input type="text" name="title" id="request-title" required placeholder="Request title name "/>
        </label>
        <label >
          Requester
          <input type="text" name="requester" id="request-requester" required placeholder="Requester name"/>
        </label>
<label >
          Urgency from 1 to 10
          <input type="number" name="urgency" id="request-urgency" min="1" max="10" placeholder="low 1->10 high"/>
        </label>


        <label >
          Status
          <select name="status" id="request-sataus">
            <option value="open">Open</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </label>
        <p id="form-error" role="alert" hidden></p>
        <div class="form-actions">
          <button type="submit" id="submit-btn">Add Request</button>
          <button type="button" id="cancel-edit-btn" hidden>Cancel Edit</button>
        </div>
      </form>

      <section class="controls" aria-label="Filter requests">

        <input type="search" id="search-input" placeholder="search request title">
        <select id="filter-status">
          <option value="all">All Statueses</option>
          <option value="open">open</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
        <select id="sort-select">
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="title">Title A to Z</option>
        </select>

      </section>

      <p id="empty-state" hidden>No requests match your current filters</p>
      <div id="request-list-layout"><ul id="request-list"></ul></div>
    </main>

`

