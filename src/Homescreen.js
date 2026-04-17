import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  ScrollView,
  PermissionsAndroid,
  Alert,
  Platform,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { launchCamera } from 'react-native-image-picker';

export default function HomeScreen({ navigation }) {
  const [cameraImage, setCameraImage] = useState(null);

  const stories = [
    { id: '1', name: 'your_story', image: require('../assets/story1.jpg') },
    { id: '2', name: 'john', image: require('../assets/story2.jpg') },
    { id: '3', name: 'emma', image: require('../assets/story1.jpg') },
    { id: '4', name: 'alex', image: require('../assets/story2.jpg') },
    { id: '5', name: 'sara', image: require('../assets/story1.jpg') },
  ];

  const posts = [
    {
      id: '1',
      user: 'john_doe',
      location: 'Sunset Point',
      caption: 'Beautiful sunset 🌅',
      likes: '1,245',
      profile: require('../assets/profile.png'),
      postImage: cameraImage ? { uri: cameraImage } : require('../assets/post1.jpg'),
    },
    {
      id: '2',
      user: 'emma_wat',
      location: 'Beach Side',
      caption: 'Vacation vibes 🌴',
      likes: '932',
      profile: require('../assets/profile.png'),
      postImage: require('../assets/post2.jpg'),
    },
  ];

  const openCamera = async () => {
    const options = {
      mediaType: 'photo',
      cameraType: 'back',
      saveToPhotos: false,
    };

    launchCamera(options, (response) => {
      if (response.didCancel) {
        Alert.alert('Cancelled', 'Camera was closed');
      } else if (response.errorCode) {
        Alert.alert('Camera Error', response.errorMessage || 'Could not open camera');
      } else if (response.assets && response.assets.length > 0) {
        const imageUri = response.assets[0].uri;
        setCameraImage(imageUri);
        Alert.alert('Success', 'Photo captured successfully 📷');
      }
    });
  };

  const requestCameraPermission = async () => {
    if (Platform.OS !== 'android') {
      openCamera();
      return;
    }

    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.CAMERA,
        {
          title: 'Camera Permission',
          message: 'This app needs camera access to add a post.',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Deny',
          buttonPositive: 'Allow',
        }
      );

      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        Alert.alert('Permission Granted', 'Camera permission granted successfully.');
        openCamera();
      } else if (granted === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) {
        Alert.alert('Permission Blocked', 'Please enable camera permission from app settings.');
      } else {
        Alert.alert('Permission Denied', 'Warning: Camera access was denied.');
      }
    } catch (error) {
      Alert.alert('Error', 'Something went wrong while requesting permission.');
    }
  };

  const renderStory = ({ item }) => (
    <View style={styles.storyItem}>
      <View style={styles.storyBorder}>
        <Image source={item.image} style={styles.storyImage} />
      </View>
      <Text style={styles.storyText} numberOfLines={1}>
        {item.name}
      </Text>
    </View>
  );

  const renderPost = ({ item }) => (
    <View style={styles.postCard}>
      <View style={styles.postHeader}>
        <View style={styles.postHeaderLeft}>
          <Image source={item.profile} style={styles.profileImage} />
          <View>
            <Text style={styles.username}>{item.user}</Text>
            <Text style={styles.location}>{item.location}</Text>
          </View>
        </View>
        <Text style={styles.moreIcon}>•••</Text>
      </View>

      <Image source={item.postImage} style={styles.postImage} />

      <View style={styles.actionsRow}>
        <View style={styles.leftActions}>
          <Text style={styles.actionIcon}>♡</Text>
          <Text style={styles.actionIcon}>💬</Text>
          <Text style={styles.actionIcon}>✈</Text>
        </View>
        <Text style={styles.actionIcon}>🔖</Text>
      </View>

      <Text style={styles.likes}>{item.likes} likes</Text>

      <Text style={styles.caption}>
        <Text style={styles.captionUser}>{item.user} </Text>
        {item.caption}
      </Text>

      <Text style={styles.comments}>View all comments</Text>
      <Text style={styles.time}>2 hours ago</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#fff" barStyle="dark-content" />

      <View style={styles.header}>
        <Text style={styles.logo}>InstaLite</Text>
        <View style={styles.headerIcons}>
          <Text style={styles.headerIcon}>♡</Text>
          <Text style={styles.headerIcon}>✉</Text>
        </View>
      </View>

      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={renderPost}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.storySection}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {stories.map((item) => (
                <View key={item.id}>{renderStory({ item })}</View>
              ))}
            </ScrollView>
          </View>
        }
        contentContainerStyle={{ paddingBottom: 80 }}
      />

      <View style={styles.bottomNav}>
        <Text style={styles.navIcon}>🏠</Text>
        <Text style={styles.navIcon}>🔍</Text>

        <TouchableOpacity onPress={requestCameraPermission}>
          <Text style={styles.navIcon}>➕</Text>
        </TouchableOpacity>

        <Text style={styles.navIcon}>🎬</Text>

        <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
          <Image
            source={require('../assets/profile.png')}
            style={styles.bottomProfile}
          />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    height: 56,
    paddingHorizontal: 16,
    borderBottomWidth: 0.7,
    borderBottomColor: '#e5e5e5',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logo: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111',
  },
  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIcon: {
    fontSize: 22,
    marginLeft: 16,
  },
  storySection: {
    borderBottomWidth: 0.7,
    borderBottomColor: '#efefef',
    paddingVertical: 10,
    paddingLeft: 10,
  },
  storyItem: {
    width: 78,
    alignItems: 'center',
    marginRight: 6,
  },
  storyBorder: {
    width: 70,
    height: 70,
    borderRadius: 35,
    padding: 3,
    backgroundColor: '#f56040',
    justifyContent: 'center',
    alignItems: 'center',
  },
  storyImage: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 2,
    borderColor: '#fff',
  },
  storyText: {
    marginTop: 6,
    fontSize: 12,
    color: '#222',
  },
  postCard: {
    backgroundColor: '#fff',
    marginBottom: 12,
  },
  postHeader: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  postHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileImage: {
    width: 34,
    height: 34,
    borderRadius: 17,
    marginRight: 10,
  },
  username: {
    fontSize: 13,
    fontWeight: '700',
    color: '#111',
  },
  location: {
    fontSize: 11,
    color: '#666',
    marginTop: 1,
  },
  moreIcon: {
    fontSize: 18,
    color: '#222',
  },
  postImage: {
    width: '100%',
    height: 350,
    backgroundColor: '#f2f2f2',
  },
  actionsRow: {
    paddingHorizontal: 12,
    paddingTop: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  leftActions: {
    flexDirection: 'row',
  },
  actionIcon: {
    fontSize: 22,
    marginRight: 14,
  },
  likes: {
    paddingHorizontal: 12,
    paddingTop: 8,
    fontWeight: '700',
    color: '#111',
  },
  caption: {
    paddingHorizontal: 12,
    paddingTop: 6,
    color: '#111',
    lineHeight: 18,
  },
  captionUser: {
    fontWeight: '700',
  },
  comments: {
    paddingHorizontal: 12,
    paddingTop: 5,
    color: '#8e8e8e',
  },
  time: {
    paddingHorizontal: 12,
    paddingTop: 4,
    color: '#b0b0b0',
    fontSize: 11,
  },
  bottomNav: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 62,
    backgroundColor: '#fff',
    borderTopWidth: 0.7,
    borderTopColor: '#e5e5e5',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  navIcon: {
    fontSize: 24,
  },
  bottomProfile: {
    width: 28,
    height: 28,
    borderRadius: 14,
  },
});