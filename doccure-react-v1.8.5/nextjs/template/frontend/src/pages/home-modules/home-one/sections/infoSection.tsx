"use client";
import ImageWithBasePath from "../../../../components/image-with-base-path"


const InfoSection = () => {
  return (
   <>
  {/* Info Section */}
  <section className="info-section">
    <div className="container">
      <div className="contact-info">
        <div className="info-col">
          <div className="wow fadeOutUp" data-wow-duration="1s">
            <h3 className="info-title">Working for Your Better Health.</h3>
          </div>
          <div className="support-info wow fadeOutDown" data-wow-duration="1s">
            <div className="con-info">
              <span className="con-icon">
                <i className="isax isax-headphone5" />
              </span>
              <div className="con-details">
                <p className="title">Customer Support</p>
                <p className="description">+1 56589 54598</p>
              </div>
            </div>
            <div className="con-info">
              <span className="con-icon">
                <i className="isax isax-message-25" />
              </span>
              <div className="con-details">
                <p className="title">Drop Us an Email</p>
                <p className="description">info1256@example.com</p>
              </div>
            </div>
          </div>
        </div>
        <ImageWithBasePath
          src="assets/img/bg/info-bg.png"
          alt="element"
          className="img-fluid element-01"
        />
      </div>
    </div>
  </section>
  {/* /Info Section */}
</>

  )
}

export default InfoSection