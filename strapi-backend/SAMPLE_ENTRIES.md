Sample curl to create a Page entry (after creating content-type and generating API token or public POST access):

curl -X POST http://localhost:1337/api/pages -H "Content-Type: application/json" -d '{ "data": { "title": "Home", "slug":"home", "content":"Welcome to our site." } }'

Sample curl to create a Service:
curl -X POST http://localhost:1337/api/services -H "Content-Type: application/json" -d '{ "data": { "title": "Development", "description":"We build web apps." } }'
