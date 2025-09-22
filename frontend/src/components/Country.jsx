/* eslint-disable react/jsx-key */
/* eslint-disable no-unused-vars */

import React from 'react'
import {Link, useLocation, useNavigate} from 'react-router-dom'
import data from '../data.json'

function Country() {
    const navigate = useNavigate()
    const location = useLocation();
    const url = `${location.pathname}`;
    const index=Number(url.slice(1))

  return (
    <div className='country-container'>
        <div className='Body'>
            <button onClick={()=>{navigate("/")}} className='back-btn'>{`<- Back`}</button>
            <div className='country'>
                <img src={data[index].flag} height={`300px`} width={`400px`} />
                <div>
                    <h2>{data[index].name}</h2>
                    <div>
                        <div>
                            <div className='keys'>Native Name: </div><span className='values'>{data[index].nativeName}</span><br></br>
                            <div className='keys'>Population: </div><span className='values'>{data[index].population}</span><br></br>
                            <div className='keys'>Region: </div><span className='values'>{data[index].region}</span><br></br>
                            <div className='keys'>Sub Region: </div><span className='values'>{data[index].subregion}</span><br></br>
                            <div className='keys'>Capital: </div><span className='values'>{data[index].capital}</span><br></br>
                        </div>
                        <div>
                            <div className='keys'>Top Level Domain: </div><span className='values'>{data[index].topLevelDomain[index]}</span><br></br>
                            <div className='keys'>Currencies: </div><span className='values'>{data[index].currencies && data[index].currencies.length ? data[index].currencies.map((currency)=>{return <span className='values'>{currency.name},</span>}):null}</span><br></br>
                            <div className='keys'>Languages: </div>{data[index].languages && data[index].languages.length?data[index].languages.map((language)=>{return <span className='values'>{language.name},</span>}):null}
                        </div>
                    </div>
                <div className='border-countries-keys'>Border Countries: </div>{data[index].borders && data[index].borders.length ? data[index].borders.map((border)=>{return <span className='border-countries-values'>{border}</span>}):null}
                </div>
            </div>
        </div>
    </div>
  )
}

export default Country
