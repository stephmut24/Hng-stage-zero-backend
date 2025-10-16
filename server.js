import express from 'express'
import axios from 'axios'

const app = express()

const PORT = process.env.PORT || 3000


app.get('/me', async (req, res)=>{
    try{
        // Fetch cat fact from exterbal API

        let catFact = 'Cats are amazing creatures!';

        try {
            const response = await axios.get('https://catfact.ninja/fact', {
                timeout: 5000
            });
            catFact = response.data.fact;
        } catch (apiError) {
            console.log.error('Cat Facts API error:', apiError.message);
            // Use fallback fact if API fails
            
        }

        // Generate current UTC timestamo in ISO 8601 format
        const timestamp = new Date().toISOString();

        const profileData = {
            status: 'success',
            user: {
                email: 'stephanemugisho24@gmail.com',
                name: 'MUGISHO MUTARUSHWA Stephan',
                stack: 'Node.js/Express'
            },
            timestamp : timestamp,
            fact : catFact
        };

        res.setHeader('Content-Type', 'application/json');
        res.status(200).json(profileData)
    } catch (error) {
        console.error('Server error:', error);
        res.status(500).json({
            status: 'error',
            message: 'Internal server error'
        });
    }
});

// Health check endpoint 

app.get('/', (req, res)=>{
    res.json({message: 'API in running. Use /me endpoint for profile data.'})
})


app.listen(PORT, ()=>{
    console.log(`the server run on ${PORT}`);
    console.log(`Profile endpoint available at: http://localhost:${PORT}/me`)
})

