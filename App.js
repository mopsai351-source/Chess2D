import React, { useState } from 'react';
import {
  View, Text, Pressable, StyleSheet
} from 'react-native';
import { Chess } from 'chess.js';

const symbols = {
  wk: '♔', wq: '♕', wr: '♖',
  wb: '♗', wn: '♘', wp: '♙',
  bk: '♚', bq: '♛', br: '♜',
  bb: '♝', bn: '♞', bp: '♟'
};

export default function App() {
  const [game] = useState(() => new Chess());
  const [selected, setSelected] = useState(null);
  const [moves, setMoves] = useState([]);
  const [, refresh] = useState(0);

  function tap(square) {
    if (game.isGameOver()) return;

    const piece = game.get(square);

    if (moves.includes(square)) {
      game.move({
        from: selected,
        to: square,
        promotion: 'q'
      });

      setSelected(null);
      setMoves([]);
      refresh(n => n + 1);
      return;
    }

    if (piece && piece.color === game.turn()) {
      setSelected(square);
      setMoves(
        game.moves({
          square,
          verbose: true
        }).map(move => move.to)
      );
    } else {
      setSelected(null);
      setMoves([]);
    }
  }

  let status = game.turn() === 'w'
    ? 'Ход белых'
    : 'Ход чёрных';

  if (game.isCheckmate()) {
    status = game.turn() === 'w'
      ? 'Мат! Победили чёрные'
      : 'Мат! Победили белые';
  } else if (game.isStalemate()) {
    status = 'Пат!';
  } else if (game.isDraw()) {
    status = 'Ничья';
  } else if (game.isCheck()) {
    status += ' | Шах!';
  }

  function reset() {
    game.reset();
    setSelected(null);
    setMoves([]);
    refresh(n => n + 1);
  }

  return (
    <View style={s.container}>
      <Text style={s.title}>Chess2D</Text>
      <Text style={s.status}>{status}</Text>

      <View style={s.board}>
        {game.board().map((row, r) => (
          <View key={r} style={s.row}>
            {row.map((piece, c) => {
              const square = 'abcdefgh'[c] + (8-r);
              const legal = moves.includes(square);

              let bg = (r+c)%2 === 0
                ? '#f0d9b5' : '#b58863';

              if (selected === square) bg = '#e8cf45';
              if (legal) bg = '#91b86b';

              return (
                <Pressable
                  key={square}
                  onPress={() => tap(square)}
                  style={[s.cell, {backgroundColor: bg}]}
                >
                  <Text style={s.piece}>
                    {piece
                      ? symbols[piece.color + piece.type]
                      : legal ? '•' : ''}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        ))}
      </View>

      <Pressable style={s.button} onPress={reset}>
        <Text style={s.status}>Новая игра</Text>
      </Pressable>
    </View>
  );
}

const s = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#202020',
    alignItems: 'center',
    justifyContent: 'center'
  },
  title: {
    color: '#fff',
    fontSize: 30,
    marginBottom: 12
  },
  status: {
    color: '#fff',
    fontSize: 20,
    marginVertical: 12
  },
  board: {
    width: '96%',
    aspectRatio: 1
  },
  row: {
    flex: 1,
    flexDirection: 'row'
  },
  cell: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  piece: {
    fontSize: 30,
    color: '#111'
  },
  button: {
    backgroundColor: '#444',
    paddingHorizontal: 20,
    borderRadius: 10,
    marginTop: 20
  }
});
