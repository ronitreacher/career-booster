# Use an official, slim Python runtime as a parent image
FROM python:3.9-slim

# Set the working directory to /app
WORKDIR /app

# Copy the requirements file into the container at /app
COPY requirements.txt ./

# Install dependencies
RUN pip install --no-cache-dir --upgrade -r requirements.txt

# Copy the application code into the container
COPY ./app ./app

# This is the crucial part:
# Cloud Run will set the PORT environment variable. We tell our app to listen on that port.
# If PORT is not set (e.g., in local development), it defaults to 8080.
ENV PORT 8080

# Inform Docker that the container listens on the port defined by the PORT variable
EXPOSE $PORT

# Command to run the Uvicorn server when the container launches.
# We use shell form here to allow the $PORT variable to be substituted.
CMD uvicorn app.main:app --host 0.0.0.0 --port $PORT
