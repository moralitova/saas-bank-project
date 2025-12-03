import React from 'react';

const FAIcon = ({ 
  src,
  componentData = {},
  className = '',
  style = {},
  onClick,
  onMouseDown,
  ...props 
}) => {
  // Use componentData.icon if available, otherwise use src
  const iconClass = componentData?.icon || src || className;
  
  // Default style with color inherit
  const iconStyle = {
    ...style
  };

  return (
    <i
      className={iconClass}
      style={iconStyle}
      onClick={onClick}
      onMouseDown={onMouseDown || ((e) => e.preventDefault())}
      {...props}
    />
  );
};

export default FAIcon;

