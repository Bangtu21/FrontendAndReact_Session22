import React from 'react'
import Alert from 'react-bootstrap/Alert';

export default function Exercise05() {
    return (
        <div>
            
            <Alert variant='success' className='d-flex justify-content-between'>
                <div>Thêm tài khoản thành công</div>
                <div>X</div>
            </Alert>
            <Alert variant='danger' className='d-flex justify-content-between'>
                <div>Thêm tài khoản thất bại</div>
                <div>X</div>
            </Alert>
            <Alert variant='warning' className='d-flex justify-content-between'>
                <div>Tên không được để trống</div>
                <div>X</div>
            </Alert>
            
        </div>
    )
}
