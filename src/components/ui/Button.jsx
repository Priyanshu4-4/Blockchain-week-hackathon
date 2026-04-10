function Button({ children, variant = 'primary', ...props }) {
  return (
    <button className={variant === 'primary' ? 'primary-button' : 'secondary-button'} {...props}>
      {children}
    </button>
  )
}

export default Button
