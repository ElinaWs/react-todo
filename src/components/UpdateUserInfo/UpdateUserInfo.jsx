import React from 'react';

export const UpdateUserInfo = (props) => {
    return (
         <div>
                <input 
                    type="text" 
                    placeholder="Enter your name"
                    value={props.name}
                    onChange={(e) => props.setName(e.target.value)}
                     />
                <input 
                    type="number" 
                    placeholder="Enter your age"
                    value={props.age} 
                    onChange={(e) => props.setAge(e.target.value)}
                      />
                <input 
                    type="text" 
                    placeholder="Enter your country"
                    value={props.country}
                    onChange={(e) => props.setCountry(e.target.value)} 
                         />
            </div>
    );
};

