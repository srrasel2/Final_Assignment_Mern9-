
import Breadcrumbs from '../component/Breadcrumbs'
import Header from '../component/Header'
import Footer from '../component/Footer'
import React, { useState } from 'react';
    import { Form, Button } from 'react-bootstrap';

const ContactPage = () => {


   const [formData, setFormData] = useState({
            name: '',
            email: '',
            message: ''
        });

        const handleChange = (e) => {
            const { name, value } = e.target;
            setFormData(prevState => ({
                ...prevState,
                [name]: value
            }));
        };

        const handleSubmit = (e) => {
            e.preventDefault();
            console.log('Form data submitted:', formData);
           
        };



  return (
    <section>
    <div className='container'>
      <div className="header"><Header/></div>
      <h1>ContactPage</h1>
      <Breadcrumbs title={"Contact"}/> 
    
    </div>
    
    
    
    
    
    <div className='container'>
      <Form onSubmit={handleSubmit}>
                <Form.Group controlId="formBasicName" className="mb-3">
                    <Form.Label>Name</Form.Label>
                    <Form.Control
                        type="text"
                        placeholder="Enter your name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                    />
                </Form.Group>

                <Form.Group controlId="formBasicEmail" className="mb-3">
                    <Form.Label>Email address</Form.Label>
                    <Form.Control
                        type="email"
                        placeholder="Enter your email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                    />
                </Form.Group>

                <Form.Group controlId="formBasicMessage" className="mb-3">
                    <Form.Label>Message</Form.Label>
                    <Form.Control
                        as="textarea"
                        rows={3}
                        placeholder="Enter your message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                    />
                </Form.Group>

                <Button variant="primary" type="submit">
                    Submit
                </Button>
            </Form>


    </div>



    <footer>
        <div className='container'>
          <Footer/>
        </div>
      </footer>
  </section>
  )
}

export default ContactPage