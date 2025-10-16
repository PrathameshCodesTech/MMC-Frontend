import styled from 'styled-components';

// Screen sizes for responsive design
const screenSizes = {
  XXS: 375,
  S: 640,
  M: 768,
  L: 1024,
  XL: 1280,
};

const StyledButton = styled.button`
  border: ${(props) => props.border || '1px solid transparent'};
  outline: none;
  box-shadow: none;
  width: ${(props) => props.width || ''};
  background-color: ${(props) => props.bgColor || '#2CA01C'};
  color: ${(props) => props.textColor || '#fff'};
  padding: ${(props) => props.padding || '14px 25px'};
  border-radius: ${(props) => props.borderRadius || '10px'};
  font-size: ${(props) => props.fontSize || '18px'};
  cursor: ${(props) => props.cursor || 'pointer'};
  font-weight: ${(props) => props.fontWeight || 500};
  transition: all linear 0.4s;
  display: inline-block;
  line-height: 24px;

  @media (max-width: ${screenSizes.S}px) {
    font-size: 16px;
  }
  
  @media (max-width: ${screenSizes.XXS}px) {
    font-size: 14px;
    border-radius: 6px;
  }
  
  &:hover {
    background: ${(props) => props.hoverBgColor || ''};
    color: ${(props) => props.hoverTextColor || ''};
    border: ${(props) => props.hoverBorder || ''};
  }
  
  &:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }
`;

const Button = ({
  children,
  type = 'button',
  className,
  onClick,
  disabled = false,
  bgColor,
  textColor,
  padding,
  borderRadius,
  fontSize,
  cursor,
  fontWeight,
  hoverBgColor,
  hoverTextColor,
  hoverBoxShadow,
  width,
  hoverBorder,
  border,
  ...rest
}) => {
  return (
    <StyledButton
      className={className}
      type={type}
      onClick={onClick}
      disabled={disabled}
      bgColor={bgColor}
      textColor={textColor}
      padding={padding}
      borderRadius={borderRadius}
      fontSize={fontSize}
      cursor={cursor}
      fontWeight={fontWeight}
      hoverBgColor={hoverBgColor}
      hoverTextColor={hoverTextColor}
      hoverBoxShadow={hoverBoxShadow}
      width={width}
      hoverBorder={hoverBorder}
      border={border}
      {...rest}
    >
      {children}
    </StyledButton>
  );
};

export default Button;
