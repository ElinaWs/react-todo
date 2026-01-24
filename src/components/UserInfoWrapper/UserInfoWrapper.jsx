import React from 'react';
import { useState } from 'react';
import { UserInfo } from '../UserInfo/UserInfo';
import { UpdateUserInfo } from '../UpdateUserInfo/UpdateUserInfo';

export const UserInfoWrapper = () => {
    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const [country, setCountry] = useState('');
    return (
        <div>
            <UserInfo 
            name={name}
             age={age} 
             country={country}
             />
            <UpdateUserInfo 
            name={name}
             setName={setName} 
             age={age}
              setAge={setAge} 
              country={country} 
              setCountry={setCountry}
              />
        </div>
    );
};

