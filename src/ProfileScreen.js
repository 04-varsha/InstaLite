import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  SafeAreaView,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import DeviceInfo from 'react-native-device-info';

const imageSize = Dimensions.get('window').width / 3;

export default function ProfileScreen() {
  const [battery, setBattery] = useState(0);

  useEffect(() => {
    DeviceInfo.getBatteryLevel().then((level) => {
      setBattery(level * 100);
    });
  }, []);

  const posts = [
    { id: '1', image: require('../assets/post1.jpg') },
    { id: '2', image: require('../assets/post2.jpg') },
    { id: '3', image: require('../assets/post1.jpg') },
    { id: '4', image: require('../assets/post2.jpg') },
    { id: '5', image: require('../assets/post1.jpg') },
    { id: '6', image: require('../assets/post2.jpg') },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topBar}>
        <Text style={styles.topUsername}>john_doe</Text>
      </View>

      <View style={styles.header}>
        <Image
          source={require('../assets/profile.png')}
          style={styles.profileImage}
        />

        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>6</Text>
            <Text style={styles.statLabel}>Posts</Text>
          </View>

          <View style={styles.statItem}>
            <Text style={styles.statNumber}>2.1K</Text>
            <Text style={styles.statLabel}>Followers</Text>
          </View>

          <View style={styles.statItem}>
            <Text style={styles.statNumber}>320</Text>
            <Text style={styles.statLabel}>Following</Text>
          </View>
        </View>
      </View>

      <View style={styles.bioSection}>
        <Text style={styles.name}>John Doe</Text>
        <Text style={styles.bio}>Traveller | Photographer | Creator</Text>
        <Text style={styles.batteryText}>Battery: {battery.toFixed(0)}%</Text>
      </View>

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.editButton}>
          <Text style={styles.editButtonText}>Edit profile</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.editButton}>
          <Text style={styles.editButtonText}>Share profile</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.postsHeader}>
        <Text style={styles.postsHeaderText}>Posts</Text>
      </View>

      <FlatList
        data={posts}
        numColumns={3}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Image source={item.image} style={styles.gridImage} />
        )}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  topBar: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  topUsername: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  profileImage: {
    width: 88,
    height: 88,
    borderRadius: 44,
  },
  statsRow: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginLeft: 16,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111',
  },
  statLabel: {
    color: '#333',
    marginTop: 2,
  },
  bioSection: {
    paddingHorizontal: 16,
    marginTop: 14,
  },
  name: {
    fontWeight: '700',
    color: '#111',
  },
  bio: {
    marginTop: 4,
    color: '#222',
  },
  batteryText: {
    marginTop: 4,
    color: '#1b8f3a',
    fontWeight: '600',
  },
  buttonRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginTop: 14,
    marginBottom: 12,
  },
  editButton: {
    flex: 1,
    backgroundColor: '#efefef',
    paddingVertical: 10,
    marginRight: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  editButtonText: {
    color: '#111',
    fontWeight: '600',
  },
  postsHeader: {
    borderTopWidth: 0.7,
    borderBottomWidth: 0.7,
    borderColor: '#efefef',
    paddingVertical: 10,
    alignItems: 'center',
  },
  postsHeaderText: {
    fontWeight: '700',
    color: '#111',
  },
  gridImage: {
    width: imageSize,
    height: imageSize,
    borderWidth: 0.5,
    borderColor: '#fff',
  },
});