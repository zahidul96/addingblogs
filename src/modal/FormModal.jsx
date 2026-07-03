import React, { Fragment } from "react";
import "./FormModal.css";
import ReactDOM from "react-dom";
const Backdrop = (props) => {
  return <div className="backdrop" onClick={props.onShowForm}></div>;
};
const ModalOverLay = (props) => {
  return <div className="modal">{props.children}</div>;
};
const portalElement = document.getElementById("overlay-backdrop");
const portalElementSecond = document.getElementById("overlay");
const Modal = (props) => {
  return (
    <Fragment>
      {ReactDOM.createPortal(
        <Backdrop onShowForm={props.onShowForm} />,
        portalElement,
      )}
      {ReactDOM.createPortal(
        <ModalOverLay>{props.children}</ModalOverLay>,
        portalElementSecond,
      )}
    </Fragment>
  );
};

export default Modal;
