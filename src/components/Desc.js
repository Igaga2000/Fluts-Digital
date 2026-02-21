import React from 'react'

function Desc(props) {
  return (
    <div className='desc'>
        <p className='desc_text'>{props.desc}</p>
        <p className='desc_text_nopadding'>{props.descnop}</p>
        <span className='blue_text'>{props.bluetext}</span>
    </div>
  )
}

export default Desc;