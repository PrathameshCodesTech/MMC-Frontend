import styled from 'styled-components';

// Styled Components
const StyledInput = styled.input`
  outline: none;
  border: ${(props) => {
    if (props.hasError) return '1px solid #ef4444';
    return props.border || '1px solid #d1d5db';
  }};
  border-radius: ${(props) => props.borderRadius || '10px'};
  background: ${(props) => props.bgColor || 'transparent'};
  color: ${(props) => props.color || '#000'};
  font-size: ${(props) => props.fontSize || '0.875rem'};
  width: ${(props) => props.width || '100%'};
  font-weight: 400;
  padding: ${(props) => props.padding || '14px 15px'};
  transition: border-color 0.2s ease;
  
  &:focus {
    border-color: ${(props) => props.hasError ? '#ef4444' : '#3b82f6'};
    box-shadow: ${(props) => props.hasError ? '0 0 0 3px rgba(239, 68, 68, 0.1)' : '0 0 0 3px rgba(59, 130, 246, 0.1)'};
    opacity: 1;
    background: ${(props) => props.bgHoverColor || ''};
  }
  
  &:hover {
    opacity: 1;
    background: ${(props) => props.bgHoverColor || ''};
  }
  
  &::placeholder {
    font-size: 0.875rem;
    font-weight: 400;
  }
  
  &:disabled {
    cursor: not-allowed;
    background-color: #d9d8d8;
  }
`;

const InputDiv = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  margin-bottom: ${({ wider, noMargin }) =>
    noMargin === 'true' ? 0 : wider === 'true' ? '38px' : '20px'};
  position: relative;
  
  .icon-left,
  .icon-right {
    position: absolute;
    top: 0px;
    bottom: 0;
    margin: auto;
    display: flex;
    align-items: center;
    justify-content: end;
  }
  
  .icon-left {
    left: 10px;
  }

  .icon-right {
    right: 21px;
    cursor: pointer;
  }
  
  .inputIconSet {
    width: 100%;
    position: relative;
  }
`;

const Label = styled.label`
  font-size: 14px;
  font-weight: 500;
  margin-bottom: 10px;
  color: ${(props) => (props.labelColor ? props.labelColor : '#374151')};
`;

const ErrorText = styled.div`
  color: #ED2828;
  font-size: 12px;
  margin-top: 4px;
`;

const Input = ({
  type = 'text',
  name = '',
  placeholder = '',
  value,
  onChange,
  disabled = false,
  onBlur,
  touched,
  errors,
  noMargin,
  onKeyDown,
  onWheelCapture,
  autoFocus = false,
  noback,
  wider,
  autoComplete = 'off',
  onInput,
  maxLength,
  labelColor,
  showLeftIcon = false,
  showRightIcon = false,
  leftIcon,
  rightIcon,
  rightIconAction,
  label,
  onClick,
  readonly = false,
  border,
  borderRadius,
  bgColor,
  bgHoverColor,
  color,
  fontSize,
  padding,
  width,
  ...rest
}) => {
  // Check if field has error
  const hasError = touched && errors && touched[name] && errors[name];

  return (
    <InputDiv
      noMargin={noMargin}
      noback={noback ? 'true' : 'false'}
      wider={wider}
    >
      {label && <Label labelColor={labelColor}>{label}</Label>}
      
      {showLeftIcon && (
        <span className="icon-left">
          <img src={leftIcon} alt="left-icon" />
        </span>
      )}
      
      <div className="inputIconSet">
        <StyledInput
          type={type}
          name={name}
          placeholder={placeholder}
          onChange={onChange}
          onBlur={onBlur}
          value={value}
          disabled={disabled}
          onKeyDown={onKeyDown}
          onWheelCapture={onWheelCapture}
          autoFocus={autoFocus}
          autoComplete={autoComplete}
          onInput={onInput}
          maxLength={maxLength}
          hasError={hasError}
          onClick={onClick}
          readOnly={readonly}
          border={border}
          borderRadius={borderRadius}
          bgColor={bgColor}
          bgHoverColor={bgHoverColor}
          color={color}
          fontSize={fontSize}
          padding={padding}
          width={width}
          {...rest}
        />
        
        {showRightIcon && (
          <span className="icon-right" onClick={rightIconAction}>
            <img src={rightIcon} alt="right-icon" />
          </span>
        )}
      </div>
      
      {hasError && (
        <ErrorText>{errors[name]}</ErrorText>
      )}
    </InputDiv>
  );
};

export default Input;