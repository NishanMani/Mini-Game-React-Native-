import { Text, StyleSheet } from 'react-native';
import Colors from '../../constants/colors';

function instructionText({children, style}) {
    return (
         <Text style={[style, styles.instructionText]}>{children}</Text>
    )
}

export default instructionText;

const styles=StyleSheet.create({
    instructionText: {
    fontSize: 24,
    color: Colors.accent500,
    textAlign: 'center',
  },
})  