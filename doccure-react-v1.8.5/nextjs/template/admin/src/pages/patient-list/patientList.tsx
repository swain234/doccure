"use client";
import ImageWithBasePath from "@/components/image-with-base-path"
import { all_routes } from "@/routes/all_routes"
import Link from "next/link"


const PatientListComponent = () => {
  return (
   <>
  {/* Page Wrapper */}
  <div className="page-wrapper">
    <div className="content container-fluid">
      {/* Page Header */}
      <div className="page-header">
        <div className="row">
          <div className="col-sm-12">
            <h3 className="page-title">List of Patient</h3>
            <ul className="breadcrumb">
              <li className="breadcrumb-item">
                <Link href={all_routes.adminDashboard}>Dashboard</Link>
              </li>
              <li className="breadcrumb-item">
                <Link href="#;">Users</Link>
              </li>
              <li className="breadcrumb-item active">Patient</li>
            </ul>
          </div>
        </div>
      </div>
      {/* /Page Header */}
      <div className="row">
        <div className="col-sm-12">
          <div className="card">
            <div className="card-body">
              <div className="table-responsive">
                <div className="table-responsive">
                  <table className="datatable table table-hover table-center mb-0">
                    <thead>
                      <tr>
                        <th>Patient ID</th>
                        <th>Patient Name</th>
                        <th>Age</th>
                        <th>Address</th>
                        <th>Phone</th>
                        <th>Last Visit</th>
                        <th>Paid</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>#PT001</td>
                        <td>
                          <h2 className="table-avatar">
                            <Link
                              href={all_routes.adminProfile}
                              className="avatar avatar-sm me-2"
                            >
                              <ImageWithBasePath
                                className="avatar-img rounded-circle"
                                src="assets/img/patients/patient1.jpg"
                                alt="User Image"
                              />
                            </Link>
                            <Link href={all_routes.adminProfile}>Charlene Reed </Link>
                          </h2>
                        </td>
                        <td>29</td>
                        <td>
                          4417 Goosetown Drive, Taylorsville, North Carolina,
                          28681
                        </td>
                        <td>8286329170</td>
                        <td>20 Oct 2023</td>
                        <td>$100.00</td>
                      </tr>
                      <tr>
                        <td>#PT002</td>
                        <td>
                          <h2 className="table-avatar">
                            <Link
                              href={all_routes.adminProfile}
                              className="avatar avatar-sm me-2"
                            >
                              <ImageWithBasePath
                                className="avatar-img rounded-circle"
                                src="assets/img/patients/patient2.jpg"
                                alt="User Image"
                              />
                            </Link>
                            <Link href={all_routes.adminProfile}>Travis Trimble </Link>
                          </h2>
                        </td>
                        <td>23</td>
                        <td>4026 Fantages Way, Brunswick, Maine, 04011</td>
                        <td>2077299974</td>
                        <td>22 Oct 2023</td>
                        <td>$200.00</td>
                      </tr>
                      <tr>
                        <td>#PT003</td>
                        <td>
                          <h2 className="table-avatar">
                            <Link
                              href={all_routes.adminProfile}
                              className="avatar avatar-sm me-2"
                            >
                              <ImageWithBasePath
                                className="avatar-img rounded-circle"
                                src="assets/img/patients/patient3.jpg"
                                alt="User Image"
                              />
                            </Link>
                            <Link href={all_routes.adminProfile}>Carl Kelly</Link>
                          </h2>
                        </td>
                        <td>29</td>
                        <td>2037 Pearcy Avenue, Decatur, Indiana, 46733</td>
                        <td>2607247769</td>
                        <td>21 Oct 2023</td>
                        <td>$250.00</td>
                      </tr>
                      <tr>
                        <td>#PT004</td>
                        <td>
                          <h2 className="table-avatar">
                            <Link
                              href={all_routes.adminProfile}
                              className="avatar avatar-sm me-2"
                            >
                              <ImageWithBasePath
                                className="avatar-img rounded-circle"
                                src="assets/img/patients/patient4.jpg"
                                alt="User Image"
                              />
                            </Link>
                            <Link href={all_routes.adminProfile}> Michelle Fairfax</Link>
                          </h2>
                        </td>
                        <td>25</td>
                        <td>2037 Pearcy Avenue, Decatur, Indiana, 46733</td>
                        <td>5043686874</td>
                        <td>21 Sep 2023</td>
                        <td>$150.00</td>
                      </tr>
                      <tr>
                        <td>#PT005</td>
                        <td>
                          <h2 className="table-avatar">
                            <Link
                              href={all_routes.adminProfile}
                              className="avatar avatar-sm me-2"
                            >
                              <ImageWithBasePath
                                className="avatar-img rounded-circle"
                                src="assets/img/patients/patient5.jpg"
                                alt="User Image"
                              />
                            </Link>
                            <Link href={all_routes.adminProfile}>Gina Moore</Link>
                          </h2>
                        </td>
                        <td>23</td>
                        <td>888 Everette Alley, Hialeah, Florida, 33012</td>
                        <td>9548207887</td>
                        <td>18 Sep 2023</td>
                        <td>$350.00</td>
                      </tr>
                      <tr>
                        <td>#PT006</td>
                        <td>
                          <h2 className="table-avatar">
                            <Link
                              href={all_routes.adminProfile}
                              className="avatar avatar-sm me-2"
                            >
                              <ImageWithBasePath
                                className="avatar-img rounded-circle"
                                src="assets/img/patients/patient6.jpg"
                                alt="User Image"
                              />
                            </Link>
                            <Link href={all_routes.adminProfile}>Elsie Gilley</Link>
                          </h2>
                        </td>
                        <td>16</td>
                        <td>
                          644 Coffman Alley, Bowling Green, Kentucky, 42101
                        </td>
                        <td>3153844562</td>
                        <td>18 Sep 2023</td>
                        <td>$300.00</td>
                      </tr>
                      <tr>
                        <td>#PT007</td>
                        <td>
                          <h2 className="table-avatar">
                            <Link
                              href={all_routes.adminProfile}
                              className="avatar avatar-sm me-2"
                            >
                              <ImageWithBasePath
                                className="avatar-img rounded-circle"
                                src="assets/img/patients/patient7.jpg"
                                alt="User Image"
                              />
                            </Link>
                            <Link href={all_routes.adminProfile}> Joan Gardner</Link>
                          </h2>
                        </td>
                        <td>25</td>
                        <td>
                          2399 Hillview Drive, San Francisco, California, 94103
                        </td>
                        <td>7072202603</td>
                        <td>18 Sep 2023</td>
                        <td>$250.00</td>
                      </tr>
                      <tr>
                        <td>#PT008</td>
                        <td>
                          <h2 className="table-avatar">
                            <Link
                              href={all_routes.adminProfile}
                              className="avatar avatar-sm me-2"
                            >
                              <ImageWithBasePath
                                className="avatar-img rounded-circle"
                                src="assets/img/patients/patient8.jpg"
                                alt="User Image"
                              />
                            </Link>
                            <Link href={all_routes.adminProfile}> Daniel Griffing</Link>
                          </h2>
                        </td>
                        <td>21</td>
                        <td>
                          4914 Hilltop Haven Drive, Passaic, New Jersey, 07055
                        </td>
                        <td>9737739497</td>
                        <td>7 Sep 2023</td>
                        <td>$150.00</td>
                      </tr>
                      <tr>
                        <td>#PT009</td>
                        <td>
                          <h2 className="table-avatar">
                            <Link
                              href={all_routes.adminProfile}
                              className="avatar avatar-sm me-2"
                            >
                              <ImageWithBasePath
                                className="avatar-img rounded-circle"
                                src="assets/img/patients/patient9.jpg"
                                alt="User Image"
                              />
                            </Link>
                            <Link href={all_routes.adminProfile}>Walter Roberson</Link>
                          </h2>
                        </td>
                        <td>18</td>
                        <td>
                          1299 Star Trek Drive, Panama City, Florida, 32405
                        </td>
                        <td>8503584445</td>
                        <td>11 Sep 2023</td>
                        <td>$100.00</td>
                      </tr>
                      <tr>
                        <td>#PT010</td>
                        <td>
                          <h2 className="table-avatar">
                            <Link
                              href={all_routes.adminProfile}
                              className="avatar avatar-sm me-2"
                            >
                              <ImageWithBasePath
                                className="avatar-img rounded-circle"
                                src="assets/img/patients/patient10.jpg"
                                alt="User Image"
                              />
                            </Link>
                            <Link href={all_routes.adminProfile}>Robert Rhodes</Link>
                          </h2>
                        </td>
                        <td>19</td>
                        <td>1214 Hamill Avenue, Del Mar, California, 92014</td>
                        <td>8582595285</td>
                        <td>12 Sep 2023</td>
                        <td>$120.00</td>
                      </tr>
                      <tr>
                        <td>#PT011</td>
                        <td>
                          <h2 className="table-avatar">
                            <Link
                              href={all_routes.adminProfile}
                              className="avatar avatar-sm me-2"
                            >
                              <ImageWithBasePath
                                className="avatar-img rounded-circle"
                                src="assets/img/patients/patient11.jpg"
                                alt="User Image"
                              />
                            </Link>
                            <Link href={all_routes.adminProfile}>Harry Williams</Link>
                          </h2>
                        </td>
                        <td>9</td>
                        <td>4566 Sampson Street, Denver, Colorado, 80202</td>
                        <td>3036077075</td>
                        <td>14 Sep 2023</td>
                        <td>$130.00</td>
                      </tr>
                      <tr>
                        <td>#PT012</td>
                        <td>
                          <h2 className="table-avatar">
                            <Link
                              href={all_routes.adminProfile}
                              className="avatar avatar-sm me-2"
                            >
                              <ImageWithBasePath
                                className="avatar-img rounded-circle"
                                src="assets/img/patients/patient12.jpg"
                                alt="User Image"
                              />
                            </Link>
                            <Link href={all_routes.adminProfile}>Robert Johnston</Link>
                          </h2>
                        </td>
                        <td>29</td>
                        <td>1996 Crummit Lane, Beatrice, Nebraska, 68310</td>
                        <td>4022231492</td>
                        <td>7 Nov 2023</td>
                        <td>$260.00</td>
                      </tr>
                      <tr>
                        <td>#PT013</td>
                        <td>
                          <h2 className="table-avatar">
                            <Link
                              href={all_routes.adminProfile}
                              className="avatar avatar-sm me-2"
                            >
                              <ImageWithBasePath
                                className="avatar-img rounded-circle"
                                src="assets/img/patients/patient13.jpg"
                                alt="User Image"
                              />
                            </Link>
                            <Link href={all_routes.adminProfile}>Tracy Mason</Link>
                          </h2>
                        </td>
                        <td>32</td>
                        <td>4211 Vesta Drive, TOLEDO, Washington, 98591</td>
                        <td>7737265795</td>
                        <td>9 Nov 2023</td>
                        <td>$290.00</td>
                      </tr>
                      <tr>
                        <td>#PT014</td>
                        <td>
                          <h2 className="table-avatar">
                            <Link
                              href={all_routes.adminProfile}
                              className="avatar avatar-sm me-2"
                            >
                              <ImageWithBasePath
                                className="avatar-img rounded-circle"
                                src="assets/img/patients/patient14.jpg"
                                alt="User Image"
                              />
                            </Link>
                            <Link href={all_routes.adminProfile}> Daniel Finch</Link>
                          </h2>
                        </td>
                        <td>23</td>
                        <td>
                          186 Bryan Street, Greensboro, North Carolina, 27409
                        </td>
                        <td>3362314023</td>
                        <td>5 Nov 2023</td>
                        <td>$300.00</td>
                      </tr>
                      <tr>
                        <td>#PT015</td>
                        <td>
                          <h2 className="table-avatar">
                            <Link
                              href={all_routes.adminProfile}
                              className="avatar avatar-sm me-2"
                            >
                              <ImageWithBasePath
                                className="avatar-img rounded-circle"
                                src="assets/img/patients/patient15.jpg"
                                alt="User Image"
                              />
                            </Link>
                            <Link href={all_routes.adminProfile}>Jessica Garza</Link>
                          </h2>
                        </td>
                        <td>10</td>
                        <td>4672 Rose Street, Schaumburg, Illinois, 60173</td>
                        <td>7082788201</td>
                        <td>6 Nov 2023</td>
                        <td>$310.00</td>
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
  {/* /Page Wrapper */}
</>

  )
}

export default PatientListComponent