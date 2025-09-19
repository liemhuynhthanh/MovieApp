import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import SeatCard from './components/SeatCard';

export interface Seat {
  number: number,
  isBooked: boolean,
  isSelected: boolean
}
const initSeat: Seat[] = Array.from({ length: 40 }, (_, i) => ({
  number: i + 1,
  isBooked: i>=20?true:false,
  isSelected: false
}))

export default function App() {
  const handSelectSeat = (seatNumber: number) => {
    const seat=seats.find(s=>s.number===seatNumber);
    if(!seat) return
    if(seat.isBooked){

      Alert.alert('Seat is already booked')
      return
    }
    setSeats((prevSeats) => prevSeats.map(s => s.number === seatNumber ? { ...s, isSelected: !s.isSelected } : s))
  };
  const sumbitBooking=()=>{
    const selectedSeats=seats.filter(s=>s.isSelected)
    if(selectedSeats.length===0){
      Alert.alert('No seats selected')
      return
    }
    Alert.alert(`You have booked ${selectedSeats.length} seats`)
    setSeats((prevSeats) => prevSeats.map(s => s.isSelected ? { ...s, isSelected: false, isBooked: true } : s))
  }

  const [seats, setSeats] = useState<Seat[]>(initSeat)
  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <View style={styles.title}>
        <Text style={{
          fontSize: 30,
          fontWeight: 'bold',
          textAlign: 'center',
          marginBottom: 20
        }}>
          Book Movie</Text>
      </View>

      <FlatList
        style={styles.seatContainer}
        numColumns={5}
        data={seats}
        renderItem={({ item }) => (
          <SeatCard onClick={handSelectSeat} key={item.number}
            number={item.number}
            isBooked={item.isBooked}
            isSelected={item.isSelected}
          />
        )}
        keyExtractor={item => item.number.toString()}
      />
      <View style={{alignItems: 'center',paddingBottom: 100}}>
        <TouchableOpacity style={{backgroundColor: 'blue',padding: 10,borderRadius: 5}} onPress={sumbitBooking}>
          <Text style={{color: 'white'}}>Add movie</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    backgroundColor: '#fff',
  },
  title: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',

  },
  seatContainer: {
    flexDirection: 'row',
    margin: 20,
  },
  
});
