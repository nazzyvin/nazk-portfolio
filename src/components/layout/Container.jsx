function Container({ children, className = '' }) {
  return (
    <div className={`mx-auto w-full max-w-content px-5 md:px-16 ${className}`}>
      {children}
    </div>
  )
}

export default Container