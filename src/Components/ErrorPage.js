import React from 'react'

const ErrorPage = () => {
  return (
    <div className='container items-center justify-center errorpage'>
      <div className='text-center pt-6 row '>
        <div className='md:text-xl col-12 col-lg-6 text-lg lg:text-2xl text-gray-600 errordiv'>
          <h1 className='lg:mt-12  text-3xl md:text-4xl lg:text-4xl text-gray-800'>
            Page Not Found
          </h1>

          <p className='md:text-xl text-lg lg:text-2xl text-gray-600'> Sorry, the page you are looking for could not be found.</p>
        </div>
        <div className='errorimgsection '>
          <img
            src='assets/img/error404.jpg'
            alt='error'
            className='img'
          />
        </div>

      </div>
    </div>
  )
}

export default ErrorPage;
