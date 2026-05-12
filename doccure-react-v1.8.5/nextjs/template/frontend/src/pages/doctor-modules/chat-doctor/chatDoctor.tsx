import ImageWithBasePath from "@/components/image-with-base-path";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { image_path } from "@/environment";
import Link from "next/link";

const ChatDoctorComponents = () => {
  // Lightbox state
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // Gallery images - using image_path for consistency with ImageWithBasePath
  const galleryImages = [
    { src: `${image_path}assets/img/media/media-02.jpg` },
    { src: `${image_path}assets/img/media/media-03.jpg` },
    { src: `${image_path}assets/img/media/media-01.jpg` },
  ];

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };
  return (
    <div className="page-wrapper chat-page-wrapper">
      <div className="container">
        <div className="content doctor-content">
          <div className="chat-sec">
            {/* sidebar group */}
            <div className="sidebar-group left-sidebar chat_sidebar">
              {/* Chats sidebar */}
              <div
                id="chats"
                className="left-sidebar-wrap sidebar active slimscroll"
              >
                <div className="slimscroll-active-sidebar">
                  {/* Left Chat Title */}
                  <div className="left-chat-title all-chats">
                    <div className="setting-title-head">
                      <h4> All Chats</h4>
                    </div>
                    <div className="add-section">
                      {/* Chat Search */}
                      <form>
                        <div className="user-chat-search">
                          <span className="form-control-feedback">
                            <i className="fa-solid fa-magnifying-glass" />
                          </span>
                          <input
                            type="text"
                            name="chat-search"
                            placeholder="Search"
                            className="form-control"
                          />
                        </div>
                      </form>
                      {/* /Chat Search */}
                    </div>
                  </div>
                  {/* /Left Chat Title */}
                  {/* Top Online Contacts */}
                  <div className="top-online-contacts">
                    <div className="fav-title">
                      <h6>Online Now</h6>
                      <Link href="#">View All</Link>
                    </div>
                    <div className="swiper-container">
                      <Swiper
                        slidesPerView={5}
                        spaceBetween={15}
                        className="swiper-wrapper"
                      >
                        <SwiperSlide className="swiper-slide">
                          <div className="top-contacts-box">
                            <div className="profile-img online">
                              <ImageWithBasePath
                                src="assets/img/doctors-dashboard/profile-01.jpg"
                                alt="Img"
                              />
                            </div>
                          </div>
                        </SwiperSlide>
                        <SwiperSlide className="swiper-slide">
                          <div className="top-contacts-box">
                            <div className="profile-img online">
                              <ImageWithBasePath
                                src="assets/img/doctors-dashboard/profile-04.jpg"
                                alt="Img"
                              />
                            </div>
                          </div>
                        </SwiperSlide>
                        <SwiperSlide className="swiper-slide">
                          <div className="top-contacts-box">
                            <div className="profile-img online">
                              <ImageWithBasePath
                                src="assets/img/doctors-dashboard/profile-03.jpg"
                                alt="Img"
                              />
                            </div>
                          </div>
                        </SwiperSlide>
                        <SwiperSlide className="swiper-slide">
                          <div className="top-contacts-box">
                            <div className="profile-img online">
                              <ImageWithBasePath
                                src="assets/img/doctors-dashboard/profile-08.jpg"
                                alt="Img"
                              />
                            </div>
                          </div>
                        </SwiperSlide>
                        <SwiperSlide className="swiper-slide">
                          <div className="top-contacts-box">
                            <div className="profile-img online">
                              <ImageWithBasePath
                                src="assets/img/doctors-dashboard/profile-06.jpg"
                                alt="Img"
                              />
                            </div>
                          </div>
                        </SwiperSlide>
                        <SwiperSlide className="swiper-slide">
                          <div className="top-contacts-box">
                            <div className="profile-img online">
                              <ImageWithBasePath
                                src="assets/img/doctors-dashboard/profile-07.jpg"
                                alt="Img"
                              />
                            </div>
                          </div>
                        </SwiperSlide>
                      </Swiper>
                    </div>
                  </div>
                  {/* /Top Online Contacts */}
                  <div className="sidebar-body chat-body" id="chatsidebar">
                    {/* Left Chat Title */}
                    <div className="d-flex justify-content-between align-items-center ps-0 pe-0">
                      <div className="fav-title pin-chat">
                        <h6>Pinned Chat</h6>
                      </div>
                    </div>
                    {/* /Left Chat Title */}
                    <ul className="user-list">
                      <li className="user-list-item">
                        <Link href="#">
                          <div className="avatar avatar-online">
                            <ImageWithBasePath
                              src="assets/img/doctors-dashboard/profile-01.jpg"
                              alt="image"
                            />
                          </div>
                          <div className="users-list-body">
                            <div>
                              <h5>Adrian Marshall</h5>
                              <p>Have you called them?</p>
                            </div>
                            <div className="last-chat-time">
                              <small className="text-muted">Just Now</small>
                              <div className="chat-pin">
                                <i className="fa-solid fa-thumbtack me-2" />
                                <i className="fa-solid fa-check-double green-check" />
                              </div>
                            </div>
                          </div>
                        </Link>
                      </li>
                      <li className="user-list-item">
                        <Link href="#">
                          <div className="avatar ">
                            <ImageWithBasePath
                              src="assets/img/doctors-dashboard/doctor-profile-img.jpg"
                              alt="image"
                            />
                          </div>
                          <div className="users-list-body">
                            <div>
                              <h5>Dr Joseph Boyd</h5>
                              <p>
                                <i className="fa-solid fa-video me-1" />
                                Video
                              </p>
                            </div>
                            <div className="last-chat-time">
                              <small className="text-muted">Yesterday</small>
                              <div className="chat-pin">
                                <i className="fa-solid fa-thumbtack" />
                              </div>
                            </div>
                          </div>
                        </Link>
                      </li>
                      <li className="user-list-item">
                        <Link href="#">
                          <div className="avatar avatar-online">
                            <ImageWithBasePath
                              src="assets/img/doctors-dashboard/profile-04.jpg"
                              alt="image"
                            />
                          </div>
                          <div className="users-list-body">
                            <div>
                              <h5>Catherine Gracey</h5>
                              <p>
                                <i className="fa-solid fa-file-lines me-1" />
                                Prescription.doc
                              </p>
                            </div>
                            <div className="last-chat-time">
                              <small className="text-muted">10:20 PM</small>
                              <div className="chat-pin">
                                <i className="fa-solid fa-thumbtack me-2" />
                                <i className="fa-solid fa-check-double green-check" />
                              </div>
                            </div>
                          </div>
                        </Link>
                      </li>
                    </ul>
                    {/* Left Chat Title */}
                    <div className="d-flex justify-content-between align-items-center ps-0 pe-0">
                      <div className="fav-title pin-chat">
                        <h6>Recent Chat</h6>
                      </div>
                    </div>
                    {/* /Left Chat Title */}
                    <ul className="user-list">
                      <li className="user-list-item">
                        <Link href="#">
                          <div className="avatar avatar-online">
                            <ImageWithBasePath
                              src="assets/img/doctors-dashboard/profile-02.jpg"
                              alt="image"
                            />
                          </div>
                          <div className="users-list-body">
                            <div>
                              <h5>Kelly Stevens</h5>
                              <p>Have you called them?</p>
                            </div>
                            <div className="last-chat-time">
                              <small className="text-muted">Just Now</small>
                              <div className="new-message-count">2</div>
                            </div>
                          </div>
                        </Link>
                      </li>
                      <li className="user-list-item">
                        <Link href="#">
                          <div>
                            <div className="avatar avatar-online">
                              <ImageWithBasePath
                                src="assets/img/doctors-dashboard/profile-05.jpg"
                                alt="image"
                              />
                            </div>
                          </div>
                          <div className="users-list-body">
                            <div>
                              <h5>Robert Miller</h5>
                              <p>
                                <i className="fa-solid fa-video me-1" />
                                Video
                              </p>
                            </div>
                            <div className="last-chat-time">
                              <small className="text-muted">Yesterday</small>
                              <div className="chat-pin">
                                <i className="fa-solid fa-check" />
                              </div>
                            </div>
                          </div>
                        </Link>
                      </li>
                      <li className="user-list-item">
                        <Link href="#">
                          <div className="avatar">
                            <ImageWithBasePath
                              src="assets/img/doctors-dashboard/profile-08.jpg"
                              alt="image"
                            />
                          </div>
                          <div className="users-list-body">
                            <div>
                              <h5>Emily Musick</h5>
                              <p>
                                <i className="fa-solid fa-file-lines me-1" />
                                Project Tools.doc
                              </p>
                            </div>
                            <div className="last-chat-time">
                              <small className="text-muted">10:20 PM</small>
                            </div>
                          </div>
                        </Link>
                      </li>
                      <li className="user-list-item">
                        <Link href="#">
                          <div>
                            <div className="avatar avatar-online">
                              <ImageWithBasePath
                                src="assets/img/doctors-dashboard/profile-03.jpg"
                                alt="image"
                              />
                            </div>
                          </div>
                          <div className="users-list-body">
                            <div>
                              <h5>Samuel James</h5>
                              <p>
                                <i className="fa-solid fa-microphone me-1" />
                                Audio
                              </p>
                            </div>
                            <div className="last-chat-time">
                              <small className="text-muted">12:30 PM</small>
                              <div className="chat-pin">
                                <i className="fa-solid fa-check-double green-check" />
                              </div>
                            </div>
                          </div>
                        </Link>
                      </li>
                      <li className="user-list-item">
                        <Link href="#">
                          <div>
                            <div className="avatar ">
                              <ImageWithBasePath
                                src="assets/img/doctors-dashboard/profile-02.jpg"
                                alt="image"
                              />
                            </div>
                          </div>
                          <div className="users-list-body">
                            <div>
                              <h5>Dr Shanta Neill</h5>
                              <p className="missed-call-col">
                                <i className="fa-solid fa-phone-flip me-1" />
                                Missed Call
                              </p>
                            </div>
                            <div className="last-chat-time">
                              <small className="text-muted">Yesterday</small>
                              <div className="chat-pin">
                                <i className="bx bx-microphone-off" />
                              </div>
                            </div>
                          </div>
                        </Link>
                      </li>
                      <li className="user-list-item">
                        <Link href="#">
                          <div>
                            <div className="avatar avatar-online">
                              <ImageWithBasePath
                                src="assets/img/doctors-dashboard/profile-07.jpg"
                                alt="image"
                              />
                            </div>
                          </div>
                          <div className="users-list-body">
                            <div>
                              <h5>Peter Anderson</h5>
                              <p>Have you called them?</p>
                            </div>
                            <div className="last-chat-time">
                              <small className="text-muted">23/03/24</small>
                              <div className="chat-pin">
                                <i className="fa-solid fa-check" />
                              </div>
                            </div>
                          </div>
                        </Link>
                      </li>
                      <li className="user-list-item">
                        <Link href="#">
                          <div>
                            <div className="avatar">
                              <ImageWithBasePath
                                src="assets/img/doctors-dashboard/profile-06.jpg"
                                alt="image"
                              />
                            </div>
                          </div>
                          <div className="users-list-body">
                            <div>
                              <h5>Anderea Kearns</h5>
                              <p>
                                <i className="fa-solid fa-image me-1" />
                                Photo
                              </p>
                            </div>
                            <div className="last-chat-time">
                              <small className="text-muted">20/03/24</small>
                              <div className="chat-pin">
                                <i className="fa-solid fa-check-double" />
                              </div>
                            </div>
                          </div>
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              {/* / Chats sidebar */}
            </div>
            {/* /Sidebar group */}
            {/* Chat */}
            <div className="chat chat-messages" id="middle">
              <div className="slimscroll">
                <div className="chat-inner-header">
                  <div className="chat-header">
                    <div className="user-details">
                      <div className="d-lg-none">
                        <ul className="list-inline mt-2 me-2">
                          <li className="list-inline-item">
                            <Link
                              className="text-muted px-0 left_sides"
                              href="#"
                              data-chat="open"
                            >
                              <i className="fas fa-arrow-left" />
                            </Link>
                          </li>
                        </ul>
                      </div>
                      <figure className="avatar avatar-online">
                        <ImageWithBasePath
                          src="assets/img/doctors-dashboard/profile-06.jpg"
                          alt="image"
                        />
                      </figure>
                      <div className="mt-1">
                        <h5>Anderea Kearns</h5>
                        <small className="last-seen">Online</small>
                      </div>
                    </div>
                    <div className="chat-options ">
                      <ul className="list-inline">
                        <li className="list-inline-item">
                          <Link
                            href="javascript:void(0)"
                            className="btn btn-outline-light chat-search-btn"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            title="Search"
                          >
                            <i className="fa-solid fa-magnifying-glass" />
                          </Link>
                        </li>
                        <li className="list-inline-item">
                          <Link
                            className="btn btn-outline-light no-bg"
                            href="#"
                            data-bs-toggle="dropdown"
                          >
                            <i className="fa-solid fa-ellipsis-vertical" />
                          </Link>
                          <div className="dropdown-menu dropdown-menu-end">
                            <Link href="#" className="dropdown-item ">
                              <span>
                                <i className="bx bx-x" />
                              </span>
                              Close Chat{" "}
                            </Link>
                            <Link
                              href="#"
                              className="dropdown-item"
                              data-bs-toggle="modal"
                              data-bs-target="#mute-notification"
                            >
                              <span>
                                <i className="bx bx-volume-mute" />
                              </span>
                              Mute Notification
                            </Link>
                            <Link
                              href="#"
                              className="dropdown-item"
                              data-bs-toggle="modal"
                              data-bs-target="#disappearing-messages"
                            >
                              <span>
                                <i className="bx bx-time-five" />
                              </span>
                              Disappearing Message
                            </Link>
                            <Link
                              href="#"
                              className="dropdown-item"
                              data-bs-toggle="modal"
                              data-bs-target="#clear-chat"
                            >
                              <span>
                                <i className="bx bx-brush-alt" />
                              </span>
                              Clear Message
                            </Link>
                            <Link
                              href="#"
                              className="dropdown-item"
                              data-bs-toggle="modal"
                              data-bs-target="#change-chat"
                            >
                              <span>
                                <i className="bx bx-trash-alt" />
                              </span>
                              Delete Chat
                            </Link>
                            <Link
                              href="#"
                              className="dropdown-item"
                              data-bs-toggle="modal"
                              data-bs-target="#report-user"
                            >
                              <span>
                                <i className="bx bx-dislike" />
                              </span>
                              Report
                            </Link>
                            <Link
                              href="#"
                              className="dropdown-item"
                              data-bs-toggle="modal"
                              data-bs-target="#block-user"
                            >
                              <span>
                                <i className="bx bx-block" />
                              </span>
                              Block
                            </Link>
                          </div>
                        </li>
                      </ul>
                    </div>
                    {/* Chat Search */}
                    <div className="chat-search">
                      <form>
                        <span className="form-control-feedback">
                          <i className="fa-solid fa-magnifying-glass" />
                        </span>
                        <input
                          type="text"
                          name="chat-search"
                          placeholder="Search Chats"
                          className="form-control"
                        />
                        <div className="close-btn-chat">
                          <i className="fa fa-close" />
                        </div>
                      </form>
                    </div>
                    {/* /Chat Search */}
                  </div>
                </div>
                <div className="chat-body">
                  <div className="messages">
                    <div className="chats">
                      <div className="chat-avatar">
                        <ImageWithBasePath
                          src="assets/img/doctors-dashboard/profile-06.jpg"
                          className="dreams_chat"
                          alt="image"
                        />
                      </div>
                      <div className="chat-content">
                        <div className="chat-profile-name">
                          <h6>
                            Andrea Kearns<span>8:16 PM</span>
                          </h6>
                          <div className="chat-action-btns ms-3">
                            <div className="chat-action-col">
                              <Link
                                className="#"
                                href="#"
                                data-bs-toggle="dropdown"
                              >
                                <i className="fa-solid fa-ellipsis" />
                              </Link>
                              <div className="dropdown-menu chat-drop-menu dropdown-menu-end">
                                <Link
                                  href="#"
                                  className="dropdown-item message-info-left"
                                >
                                  Message Info{" "}
                                </Link>
                                <Link href="#" className="dropdown-item">
                                  Reply
                                </Link>
                                <Link href="#" className="dropdown-item">
                                  React
                                </Link>
                                <Link href="#" className="dropdown-item">
                                  Forward
                                </Link>
                                <Link href="#" className="dropdown-item">
                                  Delete
                                </Link>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="message-content">
                          <Link href="#">Hello Doctor, </Link> could you tell a
                          diet plan that suits for me?
                          <div className="emoj-group">
                            <ul>
                              <li className="emoj-action">
                                <Link href="#">
                                  <i className="fa-regular fa-face-smile" />
                                </Link>
                                <div className="emoj-group-list">
                                  <ul>
                                    <li>
                                      <Link href="#">
                                        <ImageWithBasePath
                                          src="assets/img/icons/emoj-icon-01.svg"
                                          alt="Icon"
                                        />
                                      </Link>
                                    </li>
                                    <li>
                                      <Link href="#">
                                        <ImageWithBasePath
                                          src="assets/img/icons/emoj-icon-02.svg"
                                          alt="Icon"
                                        />
                                      </Link>
                                    </li>
                                    <li>
                                      <Link href="#">
                                        <ImageWithBasePath
                                          src="assets/img/icons/emoj-icon-03.svg"
                                          alt="Icon"
                                        />
                                      </Link>
                                    </li>
                                    <li>
                                      <Link href="#">
                                        <ImageWithBasePath
                                          src="assets/img/icons/emoj-icon-04.svg"
                                          alt="Icon"
                                        />
                                      </Link>
                                    </li>
                                    <li>
                                      <Link href="#">
                                        <ImageWithBasePath
                                          src="assets/img/icons/emoj-icon-05.svg"
                                          alt="Icon"
                                        />
                                      </Link>
                                    </li>
                                    <li className="add-emoj">
                                      <Link href="#">
                                        <i className="bx bx-plus" />
                                      </Link>
                                    </li>
                                  </ul>
                                </div>
                              </li>
                              <li>
                                <Link
                                  href="#"
                                  data-bs-toggle="modal"
                                  data-bs-target="#forward-message"
                                >
                                  <i className="fa-solid fa-share" />
                                </Link>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="chat-line">
                      <span className="chat-date">Today, March 25</span>
                    </div>
                    <div className="chats chats-right">
                      <div className="chat-content">
                        <div className="chat-profile-name text-end justify-content-end">
                          <h6>
                            Edalin Hendry
                            <span>
                              9:45 AM{" "}
                              <i className="fa-solid fa-check-double green-check" />
                            </span>
                          </h6>
                          <div className="chat-action-btns ms-3">
                            <div className="chat-action-col">
                              <Link
                                className="#"
                                href="#"
                                data-bs-toggle="dropdown"
                              >
                                <i className="fa-solid fa-ellipsis" />
                              </Link>
                              <div className="dropdown-menu chat-drop-menu dropdown-menu-end">
                                <Link
                                  href="#"
                                  className="dropdown-item message-info-left"
                                >
                                  Message Info{" "}
                                </Link>
                                <Link href="#" className="dropdown-item">
                                  Reply
                                </Link>
                                <Link href="#" className="dropdown-item">
                                  React
                                </Link>
                                <Link href="#" className="dropdown-item">
                                  Forward
                                </Link>
                                <Link href="#" className="dropdown-item">
                                  Delete
                                </Link>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="message-content ">
                          <div className="emoj-group rig-emoji-group">
                            <ul>
                              <li className="emoj-action">
                                <Link href="#">
                                  <i className="fa-regular fa-face-smile" />
                                </Link>
                                <div className="emoj-group-list">
                                  <ul>
                                    <li>
                                      <Link href="#">
                                        <ImageWithBasePath
                                          src="assets/img/icons/emoj-icon-01.svg"
                                          alt="Icon"
                                        />
                                      </Link>
                                    </li>
                                    <li>
                                      <Link href="#">
                                        <ImageWithBasePath
                                          src="assets/img/icons/emoj-icon-02.svg"
                                          alt="Icon"
                                        />
                                      </Link>
                                    </li>
                                    <li>
                                      <Link href="#">
                                        <ImageWithBasePath
                                          src="assets/img/icons/emoj-icon-03.svg"
                                          alt="Icon"
                                        />
                                      </Link>
                                    </li>
                                    <li>
                                      <Link href="#">
                                        <ImageWithBasePath
                                          src="assets/img/icons/emoj-icon-04.svg"
                                          alt="Icon"
                                        />
                                      </Link>
                                    </li>
                                    <li>
                                      <Link href="#">
                                        <ImageWithBasePath
                                          src="assets/img/icons/emoj-icon-05.svg"
                                          alt="Icon"
                                        />
                                      </Link>
                                    </li>
                                    <li className="add-emoj">
                                      <Link href="#">
                                        <i className="bx bx-plus" />
                                      </Link>
                                    </li>
                                  </ul>
                                </div>
                              </li>
                              <li>
                                <Link
                                  href="#"
                                  data-bs-toggle="modal"
                                  data-bs-target="#forward-message"
                                >
                                  <i className="fa-solid fa-share" />
                                </Link>
                              </li>
                            </ul>
                          </div>
                          <div className="chat-voice-group">
                            <ul>
                              <li>
                                <Link href="#">
                                  <span>
                                    <ImageWithBasePath
                                      src="assets/img/icons/play-01.svg"
                                      alt="image"
                                    />
                                  </span>
                                </Link>
                              </li>
                              <li>
                                <ImageWithBasePath
                                  src="assets/img/icons/voice.svg"
                                  alt="image"
                                />
                              </li>
                              <li>0:05</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                      <div className="chat-avatar">
                        <ImageWithBasePath
                          src="assets/img/doctors-dashboard/doctor-profile-img.jpg"
                          className="dreams_chat"
                          alt="image"
                        />
                      </div>
                    </div>
                    <div className="chats">
                      <div className="chat-avatar">
                        <ImageWithBasePath
                          src="assets/img/doctors-dashboard/profile-06.jpg"
                          className="dreams_chat"
                          alt="image"
                        />
                      </div>
                      <div className="chat-content">
                        <div className="chat-profile-name">
                          <h6>
                            Andrea Kearns<span>9:47 AM</span>
                            <span className="check-star">
                              <i className="bx bxs-star" />
                            </span>
                          </h6>
                          <div className="chat-action-btns ms-2">
                            <div className="chat-action-col">
                              <Link
                                className="#"
                                href="#"
                                data-bs-toggle="dropdown"
                              >
                                <i className="fa-solid fa-ellipsis" />
                              </Link>
                              <div className="dropdown-menu chat-drop-menu dropdown-menu-end">
                                <Link
                                  href="#"
                                  className="dropdown-item message-info-left"
                                >
                                  Message Info{" "}
                                </Link>
                                <Link href="#" className="dropdown-item">
                                  Reply
                                </Link>
                                <Link href="#" className="dropdown-item">
                                  React
                                </Link>
                                <Link href="#" className="dropdown-item">
                                  Forward
                                </Link>
                                <Link href="#" className="dropdown-item">
                                  Delete
                                </Link>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="message-content award-link chat-award-link">
                          <Link href="#" className="mb-1">
                            https://www.youtube.com/watch?v=GCmL3mS0Psk
                          </Link>
                          <ImageWithBasePath
                            src="assets/img/sending-img.jpg"
                            alt="img"
                          />
                          <div className="emoj-group">
                            <ul>
                              <li className="emoj-action">
                                <Link href="#">
                                  <i className="fa-regular fa-face-smile" />
                                </Link>
                                <div className="emoj-group-list">
                                  <ul>
                                    <li>
                                      <Link href="#">
                                        <ImageWithBasePath
                                          src="assets/img/icons/emoj-icon-01.svg"
                                          alt="Icon"
                                        />
                                      </Link>
                                    </li>
                                    <li>
                                      <Link href="#">
                                        <ImageWithBasePath
                                          src="assets/img/icons/emoj-icon-02.svg"
                                          alt="Icon"
                                        />
                                      </Link>
                                    </li>
                                    <li>
                                      <Link href="#">
                                        <ImageWithBasePath
                                          src="assets/img/icons/emoj-icon-03.svg"
                                          alt="Icon"
                                        />
                                      </Link>
                                    </li>
                                    <li>
                                      <Link href="#">
                                        <ImageWithBasePath
                                          src="assets/img/icons/emoj-icon-04.svg"
                                          alt="Icon"
                                        />
                                      </Link>
                                    </li>
                                    <li>
                                      <Link href="#">
                                        <ImageWithBasePath
                                          src="assets/img/icons/emoj-icon-05.svg"
                                          alt="Icon"
                                        />
                                      </Link>
                                    </li>
                                    <li className="add-emoj">
                                      <Link href="#">
                                        <i className="bx bx-plus" />
                                      </Link>
                                    </li>
                                  </ul>
                                </div>
                              </li>
                              <li>
                                <Link
                                  href="#"
                                  data-bs-toggle="modal"
                                  data-bs-target="#forward-message"
                                >
                                  <i className="fa-solid fa-share" />
                                </Link>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="chats chats-right">
                      <div className="chat-content">
                        <div className="chat-profile-name text-end justify-content-end">
                          <h6>
                            Edalin Hendry
                            <span>
                              9:50 AM{" "}
                              <i className="fa-solid fa-check-double green-check" />
                            </span>
                          </h6>
                          <div className="chat-action-btns ms-3">
                            <div className="chat-action-col">
                              <Link
                                className="#"
                                href="#"
                                data-bs-toggle="dropdown"
                              >
                                <i className="fa-solid fa-ellipsis" />
                              </Link>
                              <div className="dropdown-menu chat-drop-menu dropdown-menu-end">
                                <Link
                                  href="#"
                                  className="dropdown-item message-info-left"
                                >
                                  Message Info{" "}
                                </Link>
                                <Link href="#" className="dropdown-item">
                                  Reply
                                </Link>
                                <Link href="#" className="dropdown-item">
                                  React
                                </Link>
                                <Link href="#" className="dropdown-item">
                                  Forward
                                </Link>
                                <Link href="#" className="dropdown-item">
                                  Delete
                                </Link>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="message-content fancy-msg-box">
                          <div className="emoj-group wrap-emoji-group ">
                            <ul>
                              <li className="emoj-action">
                                <Link href="#">
                                  <i className="fa-regular fa-face-smile" />
                                </Link>
                                <div className="emoj-group-list">
                                  <ul>
                                    <li>
                                      <Link href="#">
                                        <ImageWithBasePath
                                          src="assets/img/icons/emoj-icon-01.svg"
                                          alt="Icon"
                                        />
                                      </Link>
                                    </li>
                                    <li>
                                      <Link href="#">
                                        <ImageWithBasePath
                                          src="assets/img/icons/emoj-icon-02.svg"
                                          alt="Icon"
                                        />
                                      </Link>
                                    </li>
                                    <li>
                                      <Link href="#">
                                        <ImageWithBasePath
                                          src="assets/img/icons/emoj-icon-03.svg"
                                          alt="Icon"
                                        />
                                      </Link>
                                    </li>
                                    <li>
                                      <Link href="#">
                                        <ImageWithBasePath
                                          src="assets/img/icons/emoj-icon-04.svg"
                                          alt="Icon"
                                        />
                                      </Link>
                                    </li>
                                    <li>
                                      <Link href="#">
                                        <ImageWithBasePath
                                          src="assets/img/icons/emoj-icon-05.svg"
                                          alt="Icon"
                                        />
                                      </Link>
                                    </li>
                                    <li className="add-emoj">
                                      <Link href="#">
                                        <i className="bx bx-plus" />
                                      </Link>
                                    </li>
                                  </ul>
                                </div>
                              </li>
                              <li>
                                <Link
                                  href="#"
                                  data-bs-toggle="modal"
                                  data-bs-target="#forward-message"
                                >
                                  <i className="fa-solid fa-share" />
                                </Link>
                              </li>
                            </ul>
                          </div>
                          <div className="download-col">
                            <ul className="nav mb-0">
                              <li>
                                <div className="image-download-col">
                                  <button
                                    onClick={() => openLightbox(0)}
                                    style={{
                                      background: "none",
                                      border: "none",
                                      padding: 0,
                                      cursor: "pointer",
                                    }}
                                  >
                                    <ImageWithBasePath
                                      src="assets/img/media/media-02.jpg"
                                      alt="Img"
                                    />
                                  </button>
                                </div>
                              </li>
                              <li>
                                <div className="image-download-col ">
                                  <button
                                    onClick={() => openLightbox(1)}
                                    style={{
                                      background: "none",
                                      border: "none",
                                      padding: 0,
                                      cursor: "pointer",
                                    }}
                                  >
                                    <ImageWithBasePath
                                      src="assets/img/media/media-03.jpg"
                                      alt="Img"
                                    />
                                  </button>
                                </div>
                              </li>
                              <li>
                                <div className="image-download-col image-not-download">
                                  <button
                                    onClick={() => openLightbox(2)}
                                    style={{
                                      background: "none",
                                      border: "none",
                                      padding: 0,
                                      cursor: "pointer",
                                    }}
                                  >
                                    <ImageWithBasePath
                                      src="assets/img/media/media-01.jpg"
                                      alt="Img"
                                    />
                                    <span>10+</span>
                                  </button>
                                </div>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                      <div className="chat-avatar">
                        <ImageWithBasePath
                          src="assets/img/doctors-dashboard/doctor-profile-img.jpg"
                          className="dreams_chat"
                          alt="image"
                        />
                      </div>
                    </div>
                    <div className="chats">
                      <div className="chat-avatar">
                        <ImageWithBasePath
                          src="assets/img/doctors-dashboard/profile-06.jpg"
                          className="dreams_chat"
                          alt="image"
                        />
                      </div>
                      <div className="chat-content">
                        <div className="chat-profile-name">
                          <h6>
                            Andrea Kearns<span>8:16 PM</span>
                          </h6>
                          <div className="chat-action-btns ms-3">
                            <div className="chat-action-col">
                              <Link
                                className="#"
                                href="#"
                                data-bs-toggle="dropdown"
                              >
                                <i className="fa-solid fa-ellipsis" />
                              </Link>
                              <div className="dropdown-menu chat-drop-menu dropdown-menu-end">
                                <Link
                                  href="#"
                                  className="dropdown-item message-info-left"
                                >
                                  Message Info{" "}
                                </Link>
                                <Link href="#" className="dropdown-item">
                                  Reply
                                </Link>
                                <Link href="#" className="dropdown-item">
                                  React
                                </Link>
                                <Link href="#" className="dropdown-item">
                                  Forward
                                </Link>
                                <Link href="#" className="dropdown-item">
                                  Delete
                                </Link>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="message-content review-files">
                          <div className="file-download d-flex align-items-center mb-0">
                            <div className="file-type d-flex align-items-center justify-content-center me-2">
                              <i className="fa-solid fa-location-dot" />
                            </div>
                            <div className="file-details">
                              <span className="file-name">My Location</span>
                              <ul>
                                <li>
                                  <Link href="#">Download</Link>
                                </li>
                              </ul>
                            </div>
                          </div>
                          <div className="emoj-group">
                            <ul>
                              <li className="emoj-action">
                                <Link href="#">
                                  <i className="fa-regular fa-face-smile" />
                                </Link>
                                <div className="emoj-group-list">
                                  <ul>
                                    <li>
                                      <Link href="#">
                                        <ImageWithBasePath
                                          src="assets/img/icons/emoj-icon-01.svg"
                                          alt="Icon"
                                        />
                                      </Link>
                                    </li>
                                    <li>
                                      <Link href="#">
                                        <ImageWithBasePath
                                          src="assets/img/icons/emoj-icon-02.svg"
                                          alt="Icon"
                                        />
                                      </Link>
                                    </li>
                                    <li>
                                      <Link href="#">
                                        <ImageWithBasePath
                                          src="assets/img/icons/emoj-icon-03.svg"
                                          alt="Icon"
                                        />
                                      </Link>
                                    </li>
                                    <li>
                                      <Link href="#">
                                        <ImageWithBasePath
                                          src="assets/img/icons/emoj-icon-04.svg"
                                          alt="Icon"
                                        />
                                      </Link>
                                    </li>
                                    <li>
                                      <Link href="#">
                                        <ImageWithBasePath
                                          src="assets/img/icons/emoj-icon-05.svg"
                                          alt="Icon"
                                        />
                                      </Link>
                                    </li>
                                    <li className="add-emoj">
                                      <Link href="#">
                                        <i className="bx bx-plus" />
                                      </Link>
                                    </li>
                                  </ul>
                                </div>
                              </li>
                              <li>
                                <Link
                                  href="#"
                                  data-bs-toggle="modal"
                                  data-bs-target="#forward-message"
                                >
                                  <i className="fa-solid fa-share" />
                                </Link>
                              </li>
                            </ul>
                          </div>
                        </div>
                        <div className="like-chat-grp">
                          <ul>
                            <li className="like-chat">
                              <Link href="#">
                                2
                                <ImageWithBasePath
                                  src="assets/img/icons/like.svg"
                                  alt="Icon"
                                />
                              </Link>
                            </li>
                            <li className="comment-chat">
                              <Link href="#">
                                2
                                <ImageWithBasePath
                                  src="assets/img/icons/heart.svg"
                                  alt="Icon"
                                />
                              </Link>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="chats">
                      <div className="chat-avatar">
                        <ImageWithBasePath
                          src="assets/img/doctors-dashboard/profile-06.jpg"
                          className="dreams_chat"
                          alt="image"
                        />
                      </div>
                      <div className="chat-content">
                        <div className="chat-profile-name">
                          <h6>
                            Andrea Kearns<span>8:16 PM</span>
                          </h6>
                          <div className="chat-action-btns ms-3">
                            <div className="chat-action-col">
                              <Link
                                className="#"
                                href="#"
                                data-bs-toggle="dropdown"
                              >
                                <i className="fa-solid fa-ellipsis" />
                              </Link>
                              <div className="dropdown-menu chat-drop-menu dropdown-menu-end">
                                <Link
                                  href="#"
                                  className="dropdown-item message-info-left"
                                >
                                  Message Info{" "}
                                </Link>
                                <Link href="#" className="dropdown-item">
                                  Reply
                                </Link>
                                <Link href="#" className="dropdown-item">
                                  React
                                </Link>
                                <Link href="#" className="dropdown-item">
                                  Forward
                                </Link>
                                <Link href="#" className="dropdown-item">
                                  Delete
                                </Link>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="message-content">
                          Thank you for your support
                          <div className="emoj-group">
                            <ul>
                              <li className="emoj-action">
                                <Link href="#">
                                  <i className="fa-regular fa-face-smile" />
                                </Link>
                                <div className="emoj-group-list">
                                  <ul>
                                    <li>
                                      <Link href="#">
                                        <ImageWithBasePath
                                          src="assets/img/icons/emoj-icon-01.svg"
                                          alt="Icon"
                                        />
                                      </Link>
                                    </li>
                                    <li>
                                      <Link href="#">
                                        <ImageWithBasePath
                                          src="assets/img/icons/emoj-icon-02.svg"
                                          alt="Icon"
                                        />
                                      </Link>
                                    </li>
                                    <li>
                                      <Link href="#">
                                        <ImageWithBasePath
                                          src="assets/img/icons/emoj-icon-03.svg"
                                          alt="Icon"
                                        />
                                      </Link>
                                    </li>
                                    <li>
                                      <Link href="#">
                                        <ImageWithBasePath
                                          src="assets/img/icons/emoj-icon-04.svg"
                                          alt="Icon"
                                        />
                                      </Link>
                                    </li>
                                    <li>
                                      <Link href="#">
                                        <ImageWithBasePath
                                          src="assets/img/icons/emoj-icon-05.svg"
                                          alt="Icon"
                                        />
                                      </Link>
                                    </li>
                                    <li className="add-emoj">
                                      <Link href="#">
                                        <i className="bx bx-plus" />
                                      </Link>
                                    </li>
                                  </ul>
                                </div>
                              </li>
                              <li>
                                <Link
                                  href="#"
                                  data-bs-toggle="modal"
                                  data-bs-target="#forward-message"
                                >
                                  <i className="fa-solid fa-share" />
                                </Link>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="chats">
                      <div className="chat-avatar">
                        <ImageWithBasePath
                          src="assets/img/doctors-dashboard/profile-06.jpg"
                          className="dreams_chat"
                          alt="image"
                        />
                      </div>
                      <div className="chat-content chat-cont-type">
                        <div className="chat-profile-name chat-type-wrapper">
                          <p>Andrea Kearns Typing...</p>
                        </div>
                      </div>
                    </div>
                    <div className="chats forward-chat-msg">
                      <div className="chat-avatar">
                        <ImageWithBasePath
                          src="assets/img/doctors-dashboard/profile-06.jpg"
                          className="dreams_chat"
                          alt="image"
                        />
                      </div>
                      <div className="chat-content">
                        <div className="chat-profile-name">
                          <h6>
                            Andrea Kearns<span>8:16 PM</span>
                          </h6>
                          <div className="chat-action-btns ms-3">
                            <div className="chat-action-col">
                              <Link
                                className="#"
                                href="#"
                                data-bs-toggle="dropdown"
                              >
                                <i className="fa-solid fa-ellipsis" />
                              </Link>
                              <div className="dropdown-menu chat-drop-menu dropdown-menu-end">
                                <Link
                                  href="#"
                                  className="dropdown-item message-info-left"
                                >
                                  Message Info{" "}
                                </Link>
                                <Link href="#" className="dropdown-item">
                                  Reply
                                </Link>
                                <Link href="#" className="dropdown-item">
                                  React
                                </Link>
                                <Link href="#" className="dropdown-item">
                                  Forward
                                </Link>
                                <Link href="#" className="dropdown-item">
                                  Delete
                                </Link>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="message-content">
                          Thank you for your support
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="chat-footer">
                <form>
                  <div className="smile-foot">
                    <div className="chat-action-btns">
                      <div className="chat-action-col">
                        <Link
                          className="action-circle"
                          href="#"
                          data-bs-toggle="dropdown"
                        >
                          <i className="fa-solid fa-ellipsis-vertical" />
                        </Link>
                        <div className="dropdown-menu dropdown-menu-end">
                          <Link href="#" className="dropdown-item ">
                            <span>
                              <i className="fa-solid fa-file-lines" />
                            </span>
                            Document
                          </Link>
                          <Link href="#" className="dropdown-item">
                            <span>
                              <i className="fa-solid fa-camera" />
                            </span>
                            Camera
                          </Link>
                          <Link href="#" className="dropdown-item">
                            <span>
                              <i className="fa-solid fa-image" />
                            </span>
                            Gallery
                          </Link>
                          <Link href="#" className="dropdown-item">
                            <span>
                              <i className="fa-solid fa-volume-high" />
                            </span>
                            Audio
                          </Link>
                          <Link href="#" className="dropdown-item">
                            <span>
                              <i className="fa-solid fa-location-dot" />
                            </span>
                            Location
                          </Link>
                          <Link href="#" className="dropdown-item">
                            <span>
                              <i className="fa-solid fa-user" />
                            </span>
                            Contact
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="smile-foot emoj-action-foot">
                    <Link href="#" className="action-circle">
                      <i className="fa-regular fa-face-smile" />
                    </Link>
                    <div className="emoj-group-list-foot down-emoji-circle">
                      <ul>
                        <li>
                          <Link href="#">
                            <ImageWithBasePath
                              src="assets/img/icons/emoj-icon-01.svg"
                              alt="Icon"
                            />
                          </Link>
                        </li>
                        <li>
                          <Link href="#">
                            <ImageWithBasePath
                              src="assets/img/icons/emoj-icon-02.svg"
                              alt="Icon"
                            />
                          </Link>
                        </li>
                        <li>
                          <Link href="#">
                            <ImageWithBasePath
                              src="assets/img/icons/emoj-icon-03.svg"
                              alt="Icon"
                            />
                          </Link>
                        </li>
                        <li>
                          <Link href="#">
                            <ImageWithBasePath
                              src="assets/img/icons/emoj-icon-04.svg"
                              alt="Icon"
                            />
                          </Link>
                        </li>
                        <li>
                          <Link href="#">
                            <ImageWithBasePath
                              src="assets/img/icons/emoj-icon-05.svg"
                              alt="Icon"
                            />
                          </Link>
                        </li>
                        <li className="add-emoj">
                          <Link href="#">
                            <i className="fa-solid fa-plus" />
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="smile-foot">
                    <Link href="#" className="action-circle">
                      <i className="fa-solid fa-microphone" />
                    </Link>
                  </div>
                  <input
                    type="text"
                    className="form-control chat_form"
                    placeholder="Type your message here..."
                  />
                  <div className="form-buttons">
                    <button className="btn send-btn" type="submit">
                      <i className="fa-solid fa-paper-plane" />
                    </button>
                  </div>
                </form>
              </div>
            </div>
            {/* /Chat */}
          </div>
        </div>
      </div>
      {/* Lightbox */}
      <Lightbox
        open={lightboxOpen}
        close={() => setLightboxOpen(false)}
        slides={galleryImages}
        index={lightboxIndex}
        on={{ view: ({ index }) => setLightboxIndex(index) }}
      />
    </div>
  );
};

export default ChatDoctorComponents;
