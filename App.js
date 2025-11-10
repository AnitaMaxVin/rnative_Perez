import React, {useState} from 'react';
import { TextInput, VirtualizedList, ActivityIndicator, View, StyleSheet, Text, Button, FlatList, Image, ImageBackground, ScrollView, SectionList, TouchableWithoutFeedback, TouchableHighlight, TouchableOpacity } from 'react-native';

const DATA = [
  {
    id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
    title: 'First Item',
  },
  {
    id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63',
    title: 'Second Item',
  },
  {
    id: '58694a0f-3da1-471f-bd96-145571e29d72',
    title: 'Third Item',
  },
];

const DATAS = [
  {
    title: 'Main dishes',
    data: ['Pizza', 'Burger', 'Risotto'],
  },
  {
    title: 'Sides',
    data: ['French Fries', 'Onion Rings', 'Fried Shrimps'],
  },
  {
    title: 'Drinks',
    data: ['Water', 'Coke', 'Beer'],
  },
  {
    title: 'Desserts',
    data: ['Cheese Cake', 'Ice Cream'],
  },
];

type ItemProps = {title: string};

const Item = ({title}: ItemProps) => (
  <View style={styles.item}>
    <Text style={styles.title}>{title}</Text>
  </View>
);

export default function App() {

  const image = {uri: 'https://legacy.reactjs.org/logo-og.png'};
  const [value, onChangeText] = React.useState('Useless Multiline Placeholder');
  const [count, setCount] = useState(0);
  const onPress = () => setCount(count + 1);


  return (
  <ScrollView>
    <ImageBackground source={image} resizeMode="cover" style={{flex: 1}}>
      <View style={styles.container}>
        
        <Text style={styles.largeText}>REACT NATIVE CORE COMPONENTS</Text>

        <Text>Activity Indicator</Text>
        <ActivityIndicator size="large" color="#0000ff" />

        <Text>Button</Text>
        <Button
          title="Press me"
          onPress={() => Alert.alert('Simple Button pressed')}
        />

        <Text>Flatlist</Text>
        <FlatList
          data={DATA}
          renderItem={({item}) => <Item title={item.title} />}
          keyExtractor={item => item.id}
          style={{ height: 150, width: '90%' }}
        />

        <Text>Image</Text>
        <Image
          style={styles.tinyLogo}
          source={require('./assets/favicon.png')}
        />

        <Text>ScrollView (inner)</Text>
        <ScrollView style={styles.scrollView}>
          <Text style={styles.texts}>
            Lorem ipsum dolor sit amet...
          </Text>
        </ScrollView>

        <Text>Section List</Text>
        <SectionList
          sections={DATAS}
          keyExtractor={(item, index) => item + index}
          renderItem={({item}) => (
            <View style={styles.item}>
              <Text style={styles.title}>{item}</Text>
            </View>
          )}
          renderSectionHeader={({section: {title}}) => (
            <Text style={styles.header}>{title}</Text>
          )}
        />

        <Text>Text</Text>
        <Text style={styles.baseText}>
          I am bold
          <Text style={styles.innerText}> and red</Text>
        </Text>

        <Text>Text Input</Text>
        <TextInput
          editable
          multiline
          numberOfLines={4}
          maxLength={40}
          onChangeText={text => onChangeText(text)}
          value={value}
          style={styles.textInput}
        />

        <Text>Touchable Highlight</Text>
        <TouchableHighlight onPress={onPress}>
          <View style={styles.button}>
            <Text>Touch Here</Text>
          </View>
        </TouchableHighlight>

        <View style={styles.countContainer}>
          <Text style={styles.countText}>{count || null}</Text>
        </View>

        <Text>Touchable Opacity</Text>
        <TouchableOpacity style={styles.button} onPress={onPress}>
          <Text>Press Here</Text>
        </TouchableOpacity>

        <Text>Touchable Without Feedback</Text>
        <TouchableWithoutFeedback onPress={onPress}>
          <View style={styles.button}>
            <Text>Touch Here</Text>
          </View>
        </TouchableWithoutFeedback>

        <Text>View</Text>
        <View style={{height: 100, backgroundColor: 'blue', flex: 0.2}} />
        <View style={{height: 100, backgroundColor: 'red', flex: 0.4}} />
        <Text>Hello World!</Text>

      </View>
    </ImageBackground>
  </ScrollView>
);

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  largeText: {
      fontSize: 20,
      padding: 20,
  },

  item: {
    backgroundColor: '#f9c2ff',
    padding: 20,
    marginVertical: 8,
  },
  title: {
    fontSize: 10,
    
  },

  tinyLogo: {
    width: 50,
    height: 50,
  },

  text: {
    color: 'white',
    fontSize: 42,
    lineHeight: 84,
    fontWeight: 'bold',
    textAlign: 'center',
    backgroundColor: '#000000c0',
  },

  scrollView: {
    backgroundColor: 'pink',
  },

  texts: {
    fontSize: 42,
    padding: 12,
  },

    baseText: {
    fontWeight: 'bold',
  },
  innerText: {
    color: 'red',
  },

   textInput: {
    padding: 10,
    borderColor: '#000',
    borderWidth: 1,
    margin: 12,
  },

   button: {
    alignItems: 'center',
    backgroundColor: '#DDDDDD',
    padding: 10,
  },
  countContainer: {
    alignItems: 'center',
    padding: 10,
  },
  countText: {
    color: '#FF00FF',
  },


});
