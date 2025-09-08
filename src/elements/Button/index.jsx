import React from 'react'
import { Link } from 'react-dom'
import propTypes from 'prop-types'

export default function Button(props) {
  const className = [props.className]
  if (props.isPrimary) className.push("btn-primary")
  if (props.isLarge) className.push("btn-lg")
  if (props.isSmall) className.push("btn-sm")
  if (props.isBlock) className.push("btn-block")
  if (props.isShadow) className.push("btn-shadow")
 console.log(className)

  const onClick = ()=>{
    if (props.onClick) props.onClick()
      }

    if(props.isDisabled || props.isLoading){
    if(props.isDisabled) className.push("disabled")
        return (
            <span className={className.join(" ")} style={props.style}>
                {
                  props.isLoading ? <>
                  <span className="spinner-border spinner-border-sm mx-5"></span>
                  <span className="sr-oly">Loading....</span>
                  </>: (props.children)
                }
           </span>
                )
  }

  if (props.type === "link"){
    if(props.isExteral){
        return <a href= {props.href} className= {className.join(" ")} type={props.style} target={props.target === "_blank" ? "_blank" : undefined} rel={props.target === "_blank" ? "noopener noreferer" : undefined}>{props.chldren}</a>
    }else{
        <Link  to= {props.href} className= {className.join(" ")} type={props.style} onClick={props.onClick}>
        {props.children}
        </Link>
    }
  }
  return (
    <button className= {className.join(" ")} type={props.style} onClick={props.onClick}>
       {props.children}
    </button>
  )
}


Button.propTypes = {
  type : propTypes.oneOf (["button", "link"]),
  onClick : propTypes.func,
  target : propTypes.string,
  href : propTypes.string,
  className : propTypes.string,
  isDisabled : propTypes.bool,
  isLoading : propTypes.bool,
  isSmall : propTypes.bool,
  isLarge : propTypes.bool,
  isBlock : propTypes.bool,
  isExteral : propTypes.bool,
  hasShadow : propTypes.bool,
}