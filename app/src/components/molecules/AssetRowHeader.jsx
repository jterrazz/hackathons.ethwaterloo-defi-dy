import React from 'react'	

export default function AssetRowHeader() {	
    return (	
        <div className="row bg-eth rounded text-white fw-bold text-start">
            <div className="col col-1 p-3">	
                Index
            </div>	
            <div className="col col-3 p-3">	
                Name	
            </div>	
            <div className="col col-1 p-3">	
                Category	
            </div>	
            <div className="col col-3 p-3 text-end">
                Locked	
            </div>	
            <div className="col col-2 p-3 text-end">
                Expires	
            </div>	
            <div className="col col-2 p-3 text-end">
                Actions	
            </div>	
        </div>	
    )	
} 