import logo from "./logo.svg";
import "./App.css";

function App() {
  return (
    <div>
      <div className="page-wrapper">
        <div className="container-fluid p-0">
          <div className="dashboard-wrap-sec">
            <div className="dashboard-wrap-sidenav">
              <div className="sidenav">
                <i class="bi bi-chevron-right"></i>
                <i class="bi bi-plus-circle"></i>
                <i class="bi bi-gear"></i>
                <i class="bi bi-search"></i>
              </div>
            </div>
            <div className="dashboard-wrap-contents">
              <header>
                <div className="row">
                  <div className="col-md-3">
                    <h2>LOGO</h2>
                  </div>
                  <div className="col-md-5">
                    <div className="input-wrapper">
                      <select>
                        <option> Category</option>
                      </select>
                      <input type="text"></input>
                    </div>
                  </div>
                  <div className="col-md-3">
                    <div className="log-icons">
                      <i class="bi bi-bell"></i>
                      <i class="bi bi-person-circle"></i>
                    </div>
                  </div>
                </div>
              </header>
              <div className="main">
                <div className="bredcrumps-wrap">
                  <a href="#">Home</a>
                  <i class="bi bi-chevron-right"></i>
                  <a href="#">Admin</a>
                  <i class="bi bi-chevron-right"></i>
                  <a href="#" className="active">
                    Access Control
                  </a>
                </div>
                <div className="dashboard-wrap">
                  <h1>Maintain Role level Acess control</h1>
                  <div className="search-creteria-tab">
                    <h5>Search Criteria</h5>
                    <div className="form-wrapper">
                      <div className="row">
                        <div className="col-md-4">
                          <div className="input-wrap">
                            <label>Role</label>
                            <input type="text" placeholder="Role"></input>
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="input-wrap">
                            <label>Acess Control type</label>
                            <select>
                              <option>Field Level</option>
                            </select>
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="input-wrap">
                            <label>Case Catogery</label>
                            <select>
                              <option>NRI</option>
                              <option>Corporate</option>
                            </select>
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="input-wrap">
                            <label>Case Sub Catogery</label>
                            <select>
                              <option>Address update</option>
                              <option>Stop Check</option>
                            </select>
                          </div>
                        </div>
                      </div>
                      <div className="button-wraper">
                        <button className="bt-btn wt-btn">Clear</button>
                        <button className="bt-btn blue-btn ">Search</button>
                      </div>
                    </div>
                  </div>
                  <div className="access-control-card">
                    <div className="card-header">
                      <div className="row">
                        <div className="col-md-6">
                          <h3>Access Control</h3>
                        </div>
                        <div className="col-md-6 d-flex justify-content-end">
                          <i class="bi bi-funnel"></i>
                        </div>
                      </div>
                    </div>
                    <div className="card-body">
                      <table>
                        <thead>
                          <tr>
                            <th>Case Category</th>
                            <th>Case Sub-Category</th>
                            <th>Field Name</th>
                            <th>Access Type</th>
                            <th>Masking Preview</th>
                            <th>Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>NRI</td>
                            <td> Address Update</td>
                            <td>Address</td>
                            <td>No access</td>
                            <td>XXXX XXXX XXXX...XXXX</td>
                            <td>
                              <div className="icon-wrap">
                                <i class="bi bi-eye"></i>
                                <i class="bi bi-pencil-square"></i>
                              </div>
                            </td>
                          </tr>
                          <tr>
                            <td>NRI</td>
                            <td> Address Update</td>
                            <td>Address</td>
                            <td>No access</td>
                            <td>XXXX XXXX XXXX...XXXX</td>
                            <td>
                              <div className="icon-wrap">
                                <i class="bi bi-eye"></i>
                                <i class="bi bi-pencil-square"></i>
                              </div>
                            </td>
                          </tr>
                          <tr>
                            <td>NRI</td>
                            <td> Address Update</td>
                            <td>Address</td>
                            <td>No access</td>
                            <td>XXXX XXXX XXXX...XXXX</td>
                            <td>
                              <div className="icon-wrap">
                                <i class="bi bi-eye"></i>
                                <i class="bi bi-pencil-square"></i>
                              </div>
                            </td>
                          </tr>
                          <tr>
                            <td>NRI</td>
                            <td> Address Update</td>
                            <td>Address</td>
                            <td>No access</td>
                            <td>XXXX XXXX XXXX...XXXX</td>
                            <td>
                              <div className="icon-wrap">
                                <i class="bi bi-eye"></i>
                                <i class="bi bi-pencil-square"></i>
                              </div>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
