# run.py

from app import create_app, db

# Create the application instance
app = create_app()

if __name__ == '__main__':
    # This block creates the database tables
    # if they don't already exist.
    with app.app_context():
        db.create_all()
    
    # Run the application in debug mode
    app.run(debug=True)

    

    