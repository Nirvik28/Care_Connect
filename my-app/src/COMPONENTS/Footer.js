import React from 'react'
import './Footer.css'  // External CSS file for cleaner styles

export const Footer = () => {
  return (
    <footer className="footer">
      <p className="footer-text">
        &copy; {new Date().getFullYear()} MyTodosList.com. All rights reserved.
      </p>
    </footer>
  )
}

export default Footer
