import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Switch,
  TouchableOpacity,
} from "react-native";

import COLORS from "../constants/colors";

export default function BookingCard({ navigation }) {

  const [calendar,setCalendar]=useState(true);
  const [sms,setSms]=useState(false);

  return(

<View style={styles.card}>

<Text style={styles.icon}>✅</Text>

<Text style={styles.title}>
Booking Confirmed
</Text>

<Text style={styles.subtitle}>
Your appointment has been scheduled successfully.
</Text>

<View style={styles.infoBox}>

<Text style={styles.heading}>Physician</Text>
<Text style={styles.value}>Dr. Anjali Rao</Text>

<Text style={styles.heading}>Date & Time</Text>
<Text style={styles.value}>Friday, Oct 24 · 08:30 AM</Text>

<Text style={styles.heading}>Location</Text>
<Text style={styles.value}>
HealthBridge Medical Center
</Text>

</View>

<View style={styles.priceRow}>
<Text>Consultation Fee</Text>
<Text>$240</Text>
</View>

<View style={styles.priceRow}>
<Text>Insurance Coverage</Text>
<Text>-$240</Text>
</View>

<View style={styles.totalRow}>
<Text style={styles.total}>
Total Due
</Text>

<Text style={styles.totalPrice}>
$0.00
</Text>
</View>

<View style={styles.switchRow}>
<Text>
Sync to Google Calendar
</Text>

<Switch
value={calendar}
onValueChange={setCalendar}
/>

</View>

<View style={styles.switchRow}>
<Text>
SMS Reminder
</Text>

<Switch
value={sms}
onValueChange={setSms}
/>

</View>

<TouchableOpacity
  style={styles.button}
  onPress={() => navigation.navigate("Home")}
>
  <Text style={styles.buttonText}>
    Done
  </Text>
</TouchableOpacity>

</View>

  );

}

const styles=StyleSheet.create({

card:{
backgroundColor:"#fff",
borderRadius:20,
padding:22,
elevation:3,
},

icon:{
fontSize:60,
textAlign:"center",
},

title:{
fontSize:28,
fontWeight:"700",
textAlign:"center",
marginTop:10,
},

subtitle:{
textAlign:"center",
marginVertical:15,
color:"#666",
},

infoBox:{
marginTop:20,
},

heading:{
fontSize:12,
color:"#888",
marginTop:12,
},

value:{
fontSize:17,
fontWeight:"600",
marginTop:3,
},

priceRow:{
flexDirection:"row",
justifyContent:"space-between",
marginTop:18,
},

totalRow:{
flexDirection:"row",
justifyContent:"space-between",
marginTop:25,
},

total:{
fontSize:20,
fontWeight:"700",
},

totalPrice:{
fontSize:22,
fontWeight:"700",
color:COLORS.primary,
},

switchRow:{
flexDirection:"row",
justifyContent:"space-between",
alignItems:"center",
marginTop:25,
},

button:{
backgroundColor:COLORS.primary,
marginTop:35,
paddingVertical:16,
borderRadius:15,
alignItems:"center",
},

buttonText:{
color:"#fff",
fontWeight:"700",
fontSize:18,
}

});