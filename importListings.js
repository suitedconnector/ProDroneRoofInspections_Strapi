import fs from 'fs';
import csv from 'csv-parser';
import fetch from 'node-fetch';

// Replace with your Strapi admin API token
const STRAPI_API_TOKEN = '<YOUR_ADMIN_API_TOKEN>';
const STRAPI_URL = 'http://localhost:1337/api/listings';

const listings = [];

// Read CSV
fs.createReadStream('listings.csv')
  .pipe(csv())
  .on('data', (row) => {
    listings.push(row);
  })
  .on('end', async () => {
    console.log(`Read ${listings.length} listings from CSV.`);

    for (const listing of listings) {
      try {
        const response = await fetch(STRAPI_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${STRAPI_API_TOKEN}`,
          },
          body: JSON.stringify({ data: listing }),
        });

        const result = await response.json();
        if (response.ok) {
          console.log(`Imported: ${listing.business_name}`);
        } else {
          console.error('Error:', result);
        }
      } catch (err) {
        console.error('Fetch error:', err);
      }
    }

    console.log('All done!');
  });
