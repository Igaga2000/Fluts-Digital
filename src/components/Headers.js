import React from 'react';
import './Components.css';

function header(props) {
  return (
    <div className='header_con'>
      <div className='page_label'>
        <span className='props_label_border'>
          {props.label}
        </span>
        
      </div>
      <h2 className='page_header'>{props.header}</h2>

      {/* <p className='page_hero_description'>{props.desc}</p> */}
    </div>
  )
}

export default header;