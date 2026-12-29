import React from 'react'

export default function TheHeader() {
    return (
        <header className="container text-start">
           <div align="center" className="d-flex align-items-center justify-content-center">
                 <img src="/icon.png" alt="" height={40} className="my-3 me-3"/>
                 <img src="/logo.png" alt="DeFi DY" width={150} height={60} className="my-3"/>
            </div>
            <div className="rounded text-white overflow-hidden d-flex align-items-center" style={{background: '#1b2638', height: '300px'}}>
                <div className="p-5">
                    <h1 className="ms-5" style={{flex:1, fontSize: '2rem'}}>
                    Invest in companies, not speculation
                    </h1>
                    <div className="ms-5" style={{flex:1, fontSize: '1rem'}}>
                        The first asset based on real performances of a protocol
                    </div>
                </div>

                <img src="/pluto.png" alt="" style={{width: '550px', marginRight: '-100px', marginTop: '14px'}}/>
            </div>
        </header>
    )
}
