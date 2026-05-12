
const SubscribeSection = () => {
  return (
   <>
  {/* Start Subscribe */}
  <section className="subscribe-section-six">
    <div className="container">
      <div className="subscribe-item-six">
        {/* start row */}
        <div className="row g-4">
          <div className="col-lg-6">
            <h2>Subscribe Newsletter</h2>
          </div>
          <div className="col-lg-6">
            <div className="subscribe-input">
              <form action="#" className="flex-grow-1">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter Email Address"
                />
                <button type="submit" className="btn-icon btn btn-secondary">
                  <i className="isax isax-arrow-right-1" />
                </button>
              </form>
            </div>
          </div>
        </div>
        {/* end row */}
      </div>
    </div>
  </section>
  {/* End Subscribe */}
</>

  )
}

export default SubscribeSection