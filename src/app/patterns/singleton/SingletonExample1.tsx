'use client';
import React, { useState } from 'react';
import { Singleton1 } from './singleton1';

const SingletonExample: React.FC = () => {
    const config = Singleton1.getInstance();
    const [theme, setTheme] = useState(config.getSetting('theme'));

    const changeTheme = () => {
        config.setSetting('theme', 'dark');
        setTheme(config.getSetting('theme'));
    };

    return (
        <div className="p-4 rounded shadow">
            <p>Current theme from singleton: {theme}</p>
            <button
                className="mt-2 px-3 py-1 bg-blue-500 text-white rounded"
                onClick={changeTheme}
            >
                Set Dark Theme
            </button>
        </div>
    );
};

export default SingletonExample;
