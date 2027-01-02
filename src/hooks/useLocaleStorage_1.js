import {useState, useEffect} from 'react';


export default function useLocaleStorage_1(key, initialValue) {
    const [value, setValue] = useState(() => {
        try{
            const saved = localStorage.getItem(key);
            return saved !== null ? JSON.parse(saved) : initialValue;
        } catch(error){
            console.error('Грешка при четене от localeStorage:', error);
            return initialValue;

        }
        });

        useEffect(() => {
            try{
                localStorage.setItem(key, JSON.stringify(value));
            }catch(error){
                console.error('Грешка при запис в localeStorage:', error);


            }


        }, [key, value]);

        return [value, setValue];




    }

