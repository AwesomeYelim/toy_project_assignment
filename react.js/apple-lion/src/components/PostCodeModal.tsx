import RawPostcode from "@actbase/react-daum-postcode";
import type { JSOptions, OnCompleteParams, PostcodeProps } from "@actbase/react-daum-postcode/lib/types";
import React from "react";
import Modal from "react-bootstrap/Modal";

// 타입은 onError 를 필수로 두지만 웹 구현(lib/app.js)은 onError 를 읽지 않는다.
const Postcode = RawPostcode as React.FC<Omit<PostcodeProps, "onError">>;

interface PostCodeModalProps {
  show: boolean;
  handleClose: () => void;
  handleCompletePostCode: (data: OnCompleteParams) => void;
}

function PostCodeModal({ show, handleClose, handleCompletePostCode }: PostCodeModalProps) {
  // animate 는 다음 우편번호 옵션 이름(animation)이 아니라 원래부터 무시되던 값이다
  const jsOptions: JSOptions & { animate: boolean } = { animate: true };
  return (
    <div>
      <Modal show={show} onHide={handleClose}>
        <Postcode
          jsOptions={jsOptions}
          onSelected={(data) => handleCompletePostCode(data)}
        />
      </Modal>
    </div>
  );
}

export default PostCodeModal;
