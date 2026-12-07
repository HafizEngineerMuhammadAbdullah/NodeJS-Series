JWT authentication flow
User logs in with email and password
           |
Server verifies credentials
           |
Server generates JWT token
           |
Client stores token and sends it with future requests
           |
Authentication middleware verifies token