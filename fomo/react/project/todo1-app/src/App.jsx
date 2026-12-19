function App() {
  return <center className="todo-container">
    <h1>Todo App</h1>
      <div className="container text-center">
        <div className="row">
        <div className="col-5">
            <input type="text" placeholder="Enter Todod Here" />
          </div>
        <div className="col-4">
            <input type="date" />
          </div>
        <div className="col-2">
            <button class="btn-solid btn-styled theme-success">Add</button>
          </div>
        </div>    
      </div>
      <div className="container text-center">
        <div className="row">
        <div className="col-5">
            <input type="text" placeholder="Enter Todod Here" />
          </div>
        <div className="col-4">
            <input type="date" />
          </div>
        <div className="col-2">
            <button class="btn-solid btn-styled theme-success">Add</button>
          </div>
        </div>    
      </div>
      <div className="container text-center">
        <div className="row">
        <div className="col-5">
            <input type="text" placeholder="Enter Todod Here" />
          </div>
        <div className="col-4">
            <input type="date" />
          </div>
        <div className="col-2">
            <button class="btn-solid btn-styled theme-danger">Add</button>
          </div>
        </div>    
      </div>
  </center>
}

export default App