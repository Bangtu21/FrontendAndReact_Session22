import React from 'react'
import Spinner from 'react-bootstrap/Spinner';

export default function Exercise06() {
    return (
        <div className='d-flex flex-column gap-3'>
            <div>
                <Spinner variant='primary'></Spinner>
            </div>
            <div>
                <Spinner variant='secondary'></Spinner>
            </div>
            <div>
                <Spinner variant='success'></Spinner>
            </div>
        </div>
    )
}
