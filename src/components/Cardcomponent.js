import React from 'react';

function Cardcomponent(props) {
  return (
    <div className='cardcomponent'>
        <img src={props.src} alt='card_image'/>
        
        <div className='cardcomponent_label'>{props.label}</div>
        <div className='cardcomponent_desc1'>{props.desc1}</div>
        <div className='cardcomponent_desc2'>{props.desc2}</div>
    </div>
  )
}

export default Cardcomponent;