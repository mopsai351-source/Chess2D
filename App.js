import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const board = [
  ['♜','♞','♝','♛','♚','♝','♞','♜'],
  ['♟','♟','♟','♟','♟','♟','♟','♟'],
  ['','','','','','','',''],
  ['','','','','','','',''],
  ['','','','','','','',''],
  ['','','','','','','',''],
  ['♙','♙','♙','♙','♙','♙','♙','♙'],
  ['♖','♘','♗','♕','♔','♗','♘','♖']
];

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Chess2D</Text>

      <View style={styles.board}>
        {board.map((row, r) => (
          <View key={r} style={styles.row}>
            {row.map((piece, c) => (
              <View
                key={c}
                style={[
                  styles.square,
                  {
                    backgroundColor:
                      (r + c) % 2 === 0
                        ? '#f0d9b5'
                        : '#b58863'
                  }
                ]}
              >
                <Text style={styles.piece}>{piece}</Text>
              </View>
            ))}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#202020',
    justifyContent: 'center',
    alignItems: 'center'
  },
  title: {
    fontSize: 28,
    color: '#ffffff',
    marginBottom: 20
  },
  board: {
    width: '96%',
    aspectRatio: 1
  },
  row: {
    flex: 1,
    flexDirection: 'row'
  },
  square: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  piece: {
    fontSize: 30,
    color: '#111111'
  }
});
