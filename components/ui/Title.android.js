import {Text,StyleSheet, Platform} from 'react-native'
import Colors from '../../constants/colors';

function Title({children}) {
    return (
         <Text style={styles.title}>{children}</Text>
    )
}

export default Title;

const styles=StyleSheet.create({
    title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    borderColor: Colors.accent500,
    // borderWidth: Platform.OS === 'android' ? 2 : 0,
    // borderWidth: Platform.select({ios:0, android:2}),
    borderWidth: 2,
    padding: 12,
  },
})