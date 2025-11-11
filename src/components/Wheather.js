import CloudIcon from '@mui/icons-material/Cloud';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Container from '@mui/material/Container';
import CssBaseline from '@mui/material/CssBaseline';
import Typography from '@mui/material/Typography';
import moment from 'moment';
import axios from 'axios';
import 'moment/locale/ar'; // Enable Arabic date support
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useDispatch, useSelector } from 'react-redux';

import { featchWeather } from '../weatherApiSlice';

export default function Weather() {
  const dispatch = useDispatch();
  const temp = useSelector((state) => {
   return state.Weather.weather
  });
  const isLoading = useSelector((state) => {
    return state.Weather.isLoading;
  });
  const { t, i18n } = useTranslation();
  const [dataAndTime, setDataAndTime] = useState('');
  
  //  Fetch weather data
  useEffect(() => {
   
  }, []);

  //  Update date/time according to current language
  useEffect(() => {
    // dispatch(chandeResult());
    dispatch(featchWeather());
    moment.locale(i18n.language === 'ar' ? 'ar' : 'en');
    setDataAndTime(moment().format('dddd, D MMMM YYYY'));
  }, [i18n.language]);

  //  Switch language and layout direction
  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'ar' : 'en';
    i18n.changeLanguage(newLang);
    document.body.dir = newLang === 'ar' ? 'rtl' : 'ltr';
  };

  return (
    <>
      <CssBaseline />
      <Container maxWidth="sm">
        <div
          style={{
            height: '100vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: i18n.language === 'ar' ? 'right' : 'left',
            direction: i18n.language === 'ar' ? 'rtl' : 'ltr',
            fontFamily:
              i18n.language === 'ar'
                ? 'Cairo, sans-serif'
                : 'Roboto, sans-serif',
          }}
        >
          <div
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)',
              color: 'white',
              padding: '30px',
              borderRadius: '20px',
              boxShadow: '0 8px 20px rgba(0, 0, 0, 0.3)',
              width: '100%',
              maxWidth: '450px',
            }}
          >
            {/* 🏙️ City name & date */}
            <div style={{ marginBottom: '20px' }}>
              <Typography variant="h3" sx={{ fontWeight: 'bold' }}>
                {t('country')}
              </Typography>
              <Typography variant="h6" sx={{ opacity: 0.9 }}>
                {dataAndTime}
              </Typography>
            </div>

            <hr
              style={{
                border: '1px solid rgba(255,255,255,0.2)',
                margin: '10px 0',
              }}
            />

            {/* 🌤️ Temperature and weather icon */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  textAlign: i18n.language === 'ar' ? 'right' : 'left',
                  direction: i18n.language === 'ar' ? 'rtl' : 'ltr',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  {isLoading ? (
                    <CircularProgress sx={{ color: 'white' }} />
                  ) : (
                    ''
                  )}

                  <Typography variant="h2" sx={{ fontWeight: 'bold' }}>
                    {temp.number ?? '--'}°C
                  </Typography>

                  <img
                    src={temp.icon}
                    alt="weather icon"
                    style={{ width: '80px', height: '80px' }}
                  />
                </div>

                <Typography
                  variant="h6"
                  sx={{
                    textTransform: 'capitalize',
                    marginBottom: '10px',
                  }}
                >
                  {t('clearSky')}
                </Typography>

                <Typography variant="subtitle1">
                  {t('min')}: {temp.min ?? '--'}°C
                </Typography>
                <Typography variant="subtitle1">
                  {t('max')}: {temp.max ?? '--'}°C
                </Typography>
              </div>

              <CloudIcon
                style={{
                  fontSize: '150px',
                  color: '#ffffffcc',
                  marginLeft: '10px',
                }}
              />
            </div>
          </div>

          {/*  Language switch button */}
          <div
            style={{
              width: '100%',
              display: 'flex',
              justifyContent:
                i18n.language === 'ar' ? 'flex-end' : 'flex-start',
              marginTop: '20px',
              maxWidth: '450px',
            }}
          >
            <Button
              onClick={toggleLanguage}
              variant="outlined"
              style={{
                color: 'white',
                borderColor: 'rgba(255,255,255,0.6)',
                borderRadius: '10px',
                textTransform: 'none',
                fontWeight: 'bold',
                padding: '8px 20px',
              }}
            >
              {t('button')}
            </Button>
          </div>
        </div>
      </Container>
    </>
  );
}
