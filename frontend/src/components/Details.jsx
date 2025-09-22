/* eslint-disable react/jsx-key */
/* eslint-disable no-unused-vars */
import React, { useCallback } from 'react'
import data from '../data.json'
import { useLocation, useNavigate } from 'react-router-dom'
function Details() {
  const navigate =useNavigate()
  
  const handleClick = (index)=>{
    navigate(`${index}`)
  }

  return (
    <div className='details-container'>
      <div className='head'>
        <div>
            <i>%</i>
            <input type="text" placeholder='Search for a Country...'/>
        </div>
        <div>
        <select id="country-list" name="country-list">
            <option value="india">India</option>
            {
                data && data.length ?
                data.map((country)=>{
                    return <option>{country.name}</option>
                })
                :null
            }
        </select>
        </div>
      </div>
      <div className='body'>
            {
                data && data.length ?
                data.map((country,index)=>{
                    return <div className='country-card' onClick={()=>handleClick(index)}>
                        <img src={country.flag}/>
                        <div>
                        <h3>{country.name}</h3>
                        <div><span>Population: </span>{country.population}</div>
                        <div><span>Region: </span>{country.region}</div>
                        <div><span>Capital: </span>{country.capital}</div>
                        </div>
                    </div>
                })
                :null
            }
      </div>
    </div>
  )
}

export default Details
