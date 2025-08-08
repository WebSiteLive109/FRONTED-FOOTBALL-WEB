import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const About = () => {
  return (
    <div>

      <div className='text-2xl text-center pt-8 border-t'>
          <Title text1={'ABOUT'} text2={'US'} />
      </div>

      <div className='my-10 flex flex-col md:flex-row gap-16'>
          <img className='w-full md:max-w-[450px]' src={assets.about_img} alt="" />
          <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
              <p>Welcome to Sialkot Sport Footballs, Sialkot Sport Football is the leading branding company, exporter, manufacturer of professional team sport Footballs, soccer and their related products. It is now reinforcing its image as a leading provider for lifestyle brands too. The company provides a comprehensive product range covering multiple product categories to a wide spectrum of end-users including professionals, corporations, schools, clubs and amateurs as well as for public and commercial applications.</p>
              <p>All our core values have placed us as leader in the Pakistan Sports market: Community commitment: - Nationwide marketing experience. - Nationwide retail business.</p>
              <b className='text-gray-800'>QUALITY SYSTEM:</b>
              <p>We adhere to the 360° Inspection System in our production control, means the QA process will be carry out through the whole process of the production, include the Sample Preparation & Confirmation, Raw Material, Production line inspection and Finished product inspection, make sure all the goods from our company is 100% corrected and under high quality.</p>
          </div>
      </div>

      <div className=' text-xl py-4'>
          <Title text1={'WHY'} text2={'CHOOSE US'} />
      </div>

      <div className='flex flex-col md:flex-row text-sm mb-20'>
          <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
            <b>Quality Assurance:</b>
            <p className=' text-gray-600'>At Sialkot Sport Footballs, we're committed to delivering high-quality products that meet our customers' expectations. Our quality assurance process ensures that every product meets our stringent standards.</p>
          </div>
          <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
            <b>Convenience:</b>
            <p className=' text-gray-600'>At Sialkot Sport Footballs, we prioritize convenience to ensure a seamless shopping experience.Easy Shopping.

1. User-friendly website and mobile app.
2. Quick search and filtering options.
3. Clear product information and images.

Multiple Payment Options: 

1. Visa.
2. Mastercard.
3. PayPal.
4. EasyPaisa.

</p>
</div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Exceptional Customer Service:</b>
          <p className='text-gray-600'>Our team of dedicated professionals is here to assist you the way, ensuring your satisfaction is our top priority.</p>
        </div>
      </div>
      <NewsletterBox/>
      
    </div>
  )
}

export default About
