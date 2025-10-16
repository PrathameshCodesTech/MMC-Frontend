import { useEffect } from 'react';
import styled, { keyframes } from 'styled-components';

// Screen sizes
const screenSizes = {
  S: 640,
  M: 768,
  L: 1024,
  XL: 1280,
};

// Keyframe animation
const scaleUp = keyframes`
  from {
    transform: scale(0.8);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
`;

const CustomModalWrapper = styled.div`
  display: ${({ show }) => (show ? 'flex' : 'none')};
  justify-content: center;
  align-items: center;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.4);
  opacity: ${({ show }) => (show ? '1' : '0')};
  transition: opacity 0.3s ease-in-out;
  animation: ${scaleUp} 0.3s cubic-bezier(0.36, 0.07, 0.19, 0.97);
  z-index: 9999;
`;

const ModalContent = styled.div`
  border-radius: 8px;
  background-color: ${(props) => (props.bgColor ? props.bgColor : '#FFFFFF')};
  border: ${(props) => (props.border ? props.border : '1px solid #e5e7eb')};
  width: 100%;
  max-width: ${(props) => (props.maxWidth ? props.maxWidth : '450px')};
  overflow: hidden;
  padding: 20px 20px;
  
  @media (max-width: ${screenSizes.M}px) {
    max-width: 90%;
    min-width: auto;
  }
`;

const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 10px;
  border-bottom: 1px solid #e5e7eb;
`;

const ModalTitle = styled.h3`
  font-weight: 700;
  font-size: 1.5rem;
  margin: 0;
  color: #111827;
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  
  &:hover {
    opacity: 0.7;
  }
`;

const CloseIcon = styled.div`
  width: 24px;
  height: 24px;
  position: relative;
  cursor: pointer;
  
  &::before,
  &::after {
    content: '';
    position: absolute;
    width: 20px;
    height: 2px;
    background-color: #6b7280;
    top: 50%;
    left: 50%;
    transition: background-color 0.2s;
  }
  
  &::before {
    transform: translate(-50%, -50%) rotate(45deg);
  }
  
  &::after {
    transform: translate(-50%, -50%) rotate(-45deg);
  }
  
  &:hover::before,
  &:hover::after {
    background-color: #111827;
  }
`;

const ModalBody = styled.div`
  padding: 16px;
`;

const Modal = ({
  isOpen = false,
  onClose,
  crossIcon = true,
  title,
  children,
  boxShadow,
  border,
  backdrop,
  maxWidth,
  bgColor,
}) => {
  const handleClickOutside = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    // Cleanup on unmount
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <CustomModalWrapper
      show={isOpen}
      onMouseDown={handleClickOutside}
    >
      <ModalContent 
        boxShadow={boxShadow} 
        border={border} 
        maxWidth={maxWidth}
        bgColor={bgColor}
      >
        {(title || crossIcon) && (
          <ModalHeader>
            {title && <ModalTitle>{title}</ModalTitle>}
            {crossIcon && (
              <CloseButton onClick={onClose}>
                <CloseIcon />
              </CloseButton>
            )}
          </ModalHeader>
        )}
        <ModalBody>{children}</ModalBody>
      </ModalContent>
    </CustomModalWrapper>
  );
};

export default Modal;
