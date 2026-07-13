import React from 'react';
import { Button, styled } from '@mui/material';

const VioletButtonStyled = styled(Button)({
  boxSizing: 'border-box',
  borderRadius: '10px',
  background: 'linear-gradient(180deg, #B431AD, #D43DCC 100%)',
  height: '44px', // Fixed height
  display: 'inline-flex', // Ensure the button only takes the width of its content
  flexDirection: 'row',
  justifyContent: 'center',
  alignItems: 'center',
  padding: '10px 20px', // Add padding to ensure spacing around the text
  gap: '10px',
  color: 'white', // Default text color
  textTransform: 'none', // Disable uppercase transformation
  whiteSpace: 'nowrap', // Prevent text from wrapping into two lines
  width: 'auto',
  '&:hover': {
    background: 'linear-gradient(180deg, #D43DCC, #B431AD 100%)', // Optional: hover effect
  },
});

export const VioletButton = ({ children, textStyle, sx, onClick, endIcon, disabled, variant, ...props }) => {
  return (
    <VioletButtonStyled
      variant={variant}
      sx={sx}
      onClick={onClick}
      disabled={disabled}
      endIcon={endIcon}
      {...props}
    >
      <span style={textStyle}>{children}</span>
    </VioletButtonStyled>
  );
};
