import React from 'react'
import { Seat } from '../App'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'



const SeatCard: React.FC<Seat & { onClick: (seatNumber: number) => void }> = ({ number, isBooked, isSelected, onClick }) => {
    let status='blue'
    if (isBooked) {
        status = 'gray'
    } else if (isSelected) {
        status = 'green'
    }
    return (
        <>
            <TouchableOpacity onPress={() => onClick(number)} style={[style.container,{backgroundColor: status}]}>
                <View>
                <Text style={{ color: 'white' }}>{number}</Text>
            </View>
            </TouchableOpacity>
        </>
    )
}
const style=StyleSheet.create({
    container: {
                flex: 1,
                width: 50,
                height: 50,
                borderWidth: 1,
                borderColor: 'black',
                margin: 8,
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: 'blue'
    }
})

export default SeatCard
