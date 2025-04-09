from rest_framework import serializers
from django.contrib.auth import get_user_model
from rest_framework.validators import UniqueValidator
from django.contrib.auth.password_validation import validate_password
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

User = get_user_model()

class MyTokenObtainPairSerializer(TokenObtainPairSerializer):
    username_field = 'email'

    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        token['email'] = user.email
        return token

    def validate(self, attrs):
        data = super().validate(attrs)
        data['email'] = self.user.email
        data['id'] = self.user.id
        return data

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ('id', 'email')
        read_only_fields = ('id',)

class RegisterSerializer(serializers.ModelSerializer):
    email = serializers.EmailField(
        required=True,
        validators=[UniqueValidator(queryset=User.objects.all())]
    )
    password = serializers.CharField(
        write_only=True, required=True, validators=[validate_password]
    )
    password2 = serializers.CharField(write_only=True, required=True)
    token = serializers.CharField(read_only=True)
    refreshToken = serializers.CharField(read_only=True)

    class Meta:
        model = User
        fields = ('email', 'password', 'password2', 'token', 'refreshToken')
        extra_kwargs = {
            'email': {'required': True},
            'password': {'write_only': True},
            'password2': {'write_only': True}
        }

    def validate(self, attrs):
        if attrs['password'] != attrs['password2']:
            raise serializers.ValidationError({"password": "Passwords do not match."})
        return attrs

    def create(self, validated_data):
        
        validated_data.pop('password2', None)
        password = validated_data.pop('password')
        
        
        user = User.objects.create_user(
            email=validated_data['email'],
            password=password
        )
        
        
        refresh = MyTokenObtainPairSerializer.get_token(user)
        
       
        self.context['token'] = str(refresh.access_token)
        self.context['refreshToken'] = str(refresh)
        
        return user

    def to_representation(self, instance):
        data = super().to_representation(instance)
        data['token'] = self.context.get('token')
        data['refreshToken'] = self.context.get('refreshToken')
        return data
