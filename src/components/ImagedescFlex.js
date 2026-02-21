import React from 'react';
import  

function ImagedescFlex(props) {
  return (
    <div className='imagedescFlex'>
        <img src={props.src} alt='felx_image' />
        
        <p className='imagedescFlex_desc'>{props.desc}</p>

        <div className='imagedescFlex'>
            <p>{props.list1}</p>
            <p>{props.list2}</p>
            <p>{props.list3}</p>
            <p>{props.list4}</p>
            <p>{props.list5}</p>
        </div>
    </div>
  )
}

export default ImagedescFlex;