# api/routes.py
import datetime
from functools import wraps
import jwt
from flask import Blueprint, request, jsonify, current_app
from ..extensions import db
from ..models import MenuItem, User, UserRole



# Create a Blueprint for API routes.
api_bp = Blueprint('api', __name__)

def token_required(f):
    """
    Decorator to verify JWT token on a route.
    It extracts the token from the Authorization header, decodes it,
    and passes the current user object to the decorated function.
    """
    @wraps(f)
    def decorated(*args, **kwargs):
        token = request.headers.get('Authorization')
        if not token:
            return jsonify({'message': 'Token is missing!'}), 401
        
        try:
            # Bearer <token>
            token = token.split(" ")[1] 
            data = jwt.decode(token, current_app.config['SECRET_KEY'], algorithms=["HS256"])
            current_user = User.query.filter_by(id=data['id']).first()
        except Exception as e:
            return jsonify({'message': 'Token is invalid!', 'error': str(e)}), 401

        return f(current_user, *args, **kwargs)
    return decorated

@api_bp.route('/ping')
def ping():
    return {'message': 'pong'}

@api_bp.route('/login', methods=['POST'])
def login():
    """
    API endpoint for user login. Returns a JWT token upon successful authentication.
    """
    auth = request.json
    if not auth or not auth.get('email') or not auth.get('password'):
        return jsonify({'message': 'Email and password required'}), 400

    user = User.query.filter_by(email=auth['email'].lower().strip()).first()
    
    if not user or not user.check_password(auth['password']):
        return jsonify({'message': 'Invalid credentials'}), 401
    
    # Generate token with user ID and an expiration time
    token_payload = {
        'id': user.id,
        'exp': datetime.datetime.utcnow() + datetime.timedelta(hours=24)
    }
    
    token = jwt.encode(token_payload, current_app.config['SECRET_KEY'], algorithm="HS256")
    
    return jsonify({'token': token}), 200

# Menu routes
@api_bp.route('/menu', methods=['GET'])
def get_menu():
    try:
        category = request.args.get('category')
        available_only = request.args.get('available', 'true').lower() == 'true'
        
        query = MenuItem.query
        if category:
            query = query.filter_by(category=category)
        if available_only:
            query = query.filter_by(available=True)
            
        items = query.order_by(MenuItem.category, MenuItem.name).all()
        
        return jsonify([item.to_dict() for item in items])
    except Exception as e:
        return jsonify({'message': 'Failed to fetch menu', 'error': str(e)}), 500

@api_bp.route('/menu/<int:item_id>', methods=['GET'])
def get_menu_item(item_id):
    try:
        item = MenuItem.query.get_or_404(item_id)
        return jsonify(item.to_dict())
    except Exception as e:
        return jsonify({'message': 'Failed to fetch menu item', 'error': str(e)}), 500

@api_bp.route('/menu', methods=['POST'])
@token_required
def add_menu_item(current_user):
    try:
        # Check if the user has admin role
        if current_user.role != UserRole.ADMIN:
            return jsonify({'message': 'Admin access required'}), 403
        
        data = request.json
        if not data or not data.get('name') or not data.get('description') or not data.get('price') or not data.get('category'):
            return jsonify({'message': 'Name, description, price and category required'}), 400
            
        new_item = MenuItem(
            name=data['name'],
            description=data['description'],
            price=float(data['price']),
            category=data['category'],
            image_url=data.get('image_url', ''),
            available=data.get('available', True)
        )
        
        db.session.add(new_item)
        db.session.commit()
        
        return jsonify({'message': 'Menu item added successfully', 'id': new_item.id}), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({'message': 'Failed to add menu item', 'error': str(e)}), 500

@api_bp.route('/menu/<int:item_id>', methods=['PUT', 'PATCH'])
@token_required
def update_menu_item(current_user, item_id):
    try:
        if current_user.role != UserRole.ADMIN:
            return jsonify({'message': 'Admin access required'}), 403
        
        item = MenuItem.query.get_or_404(item_id)
        data = request.json
        
        # Update attributes if they exist in the request data
        item.name = data.get('name', item.name)
        item.description = data.get('description', item.description)
        item.price = float(data.get('price', item.price))
        item.category = data.get('category', item.category)
        item.image_url = data.get('image_url', item.image_url)
        item.available = data.get('available', item.available)
        
        db.session.commit()
        
        return jsonify({'message': 'Menu item updated successfully', 'id': item.id})
    except Exception as e:
        db.session.rollback()
        return jsonify({'message': 'Failed to update menu item', 'error': str(e)}), 500

@api_bp.route('/menu/<int:item_id>', methods=['DELETE'])
@token_required
def delete_menu_item(current_user, item_id):
    try:
        if current_user.role != UserRole.ADMIN:
            return jsonify({'message': 'Admin access required'}), 403
        
        item = MenuItem.query.get_or_404(item_id)
        db.session.delete(item)
        db.session.commit()
        
        return jsonify({'message': 'Menu item deleted successfully'})
    except Exception as e:
        db.session.rollback()
        return jsonify({'message': 'Failed to delete menu item', 'error': str(e)}), 500