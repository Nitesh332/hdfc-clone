var getQaWalkInCSV = {};

var getQaWalkInARR = [
    {
        "City": "AURANGABAD"
    },
    {
        "City": "AURANGABAD",
        "Visiting City": "JALNA"
    },
    {
        "City": "AURANGABAD",
        "Visiting City": "WALUJ"
    },
    {
        "City": "COIMBATORE"
    },
    {
        "City": "COIMBATORE",
        "Visiting City": "ERODE"
    },
    {
        "City": "COIMBATORE",
        "Visiting City": "KAMARAJ ROAD"
    },
    {
        "City": "COIMBATORE",
        "Visiting City": "SATHYAMANGALAM"
    },
    {
        "City": "COIMBATORE",
        "Visiting City": "DHARMAPURI"
    },
    {
        "City": "COIMBATORE",
        "Visiting City": "KRISHNAGIRI"
    },
    {
        "City": "COIMBATORE",
        "Visiting City": "GANAPATHY"
    },
    {
        "City": "COIMBATORE",
        "Visiting City": "PALAKKAD"
    },
    {
        "City": "COIMBATORE",
        "Visiting City": "POLLACHI"
    },
    {
        "City": "COIMBATORE",
        "Visiting City": "TIRUPPUR"
    },
    {
        "City": "COIMBATORE",
        "Visiting City": "SALEM"
    },
    {
        "City": "COIMBATORE",
        "Visiting City": "SAI BABA COLONY"
    },
    {
        "City": "CHENNAI"
    },
    {
        "City": "CHENNAI",
        "Visiting City": "ANNA SALAI"
    },
    {
        "City": "CHENNAI",
        "Visiting City": "CHENNI"
    },
    {
        "City": "CHENNAI",
        "Visiting City": "PONDICHERRY"
    },
    {
        "City": "CHENNAI",
        "Visiting City": "VELLORE"
    },
    {
        "City": "CHENNAI",
        "Visiting City": "VELACHERRY"
    },
    {
        "City": "CHENNAI",
        "Visiting City": "VANAGARAM"
    },
    {
        "City": "CHENNAI",
        "Visiting City": "TAMBARAM"
    },
    {
        "City": "CHENNAI",
        "Visiting City": "SHOLINGANALLUR"
    },
    {
        "City": "CHENNAI",
        "Visiting City": "RAMANUJAN IT PARK"
    },
    {
        "City": "CHENNAI",
        "Visiting City": "PORUR"
    },
    {
        "City": "CHENNAI",
        "Visiting City": "MEDAVAKKAM"
    },
    {
        "City": "CHENNAI",
        "Visiting City": "MARAIMALAI NAGAR"
    },
    {
        "City": "CHENNAI",
        "Visiting City": "MADHAVARAM"
    },
    {
        "City": "CHENNAI",
        "Visiting City": "KODAMBAKKAM"
    },
    {
        "City": "CHENNAI",
        "Visiting City": "KANCHIPURAM"
    },
    {
        "City": "CHENNAI",
        "Visiting City": "EGMORE"
    },
    {
        "City": "CHENNAI",
        "Visiting City": "DLF SEZ"
    },
    {
        "City": "CHENNAI",
        "Visiting City": "ANNA NAGAR"
    },
    {
        "City": "CHENNAI",
        "Visiting City": "AMBATTUR"
    },
    {
        "City": "CHENNAI",
        "Visiting City": "ADYAR"
    },
    {
        "City": "DEHRADUN"
    },
    {
        "City": "DEHRADUN",
        "Visiting City": "PAONTA SAHIB"
    },
    {
        "City": "DEHRADUN",
        "Visiting City": "RAJPUR ROAD"
    },
    {
        "City": "DEHRADUN",
        "Visiting City": "VASANT VIHAR DEHRADUN"
    },
    {
        "City": "DEHRADUN",
        "Visiting City": "SHASHASTRADHARA"
    },
    {
        "City": "DEHRADUN",
        "Visiting City": "SAHARANPUR"
    },
    {
        "City": "DEHRADUN",
        "Visiting City": "RUDRAPUR"
    },
    {
        "City": "DEHRADUN",
        "Visiting City": "ROORKEE"
    },
    {
        "City": "DEHRADUN",
        "Visiting City": "RISHIKESH"
    },
    {
        "City": "DEHRADUN",
        "Visiting City": "MUZAFFARNAGAR"
    },
    {
        "City": "DEHRADUN",
        "Visiting City": "KASHIPUR"
    },
    {
        "City": "DEHRADUN",
        "Visiting City": "HARIDWAR - JWALAPUR"
    },
    {
        "City": "DEHRADUN",
        "Visiting City": "HARIDWAR"
    },
    {
        "City": "DEHRADUN",
        "Visiting City": "HALDWANI"
    },
    {
        "City": "DEHRADUN",
        "Visiting City": "DEHRADUN 2"
    },
    {
        "City": "DEHRADUN",
        "Visiting City": "BHANIYAWALA"
    },
    {
        "City": "DEHRADUN",
        "Visiting City": "ALMORA"
    },
    {
        "City": "BHOPAL"
    },
    {
        "City": "BHOPAL",
        "Visiting City": "BHOPAL- KOLAR ROAD"
    },
    {
        "City": "BHOPAL",
        "Visiting City": "HOSHANGABAD"
    },
    {
        "City": "BHOPAL",
        "Visiting City": "KASTURBA NAGAR"
    },
    {
        "City": "BHOPAL",
        "Visiting City": "SAGAR"
    },
    {
        "City": "BHOPAL",
        "Visiting City": "SATANA"
    },
    {
        "City": "BHOPAL",
        "Visiting City": "BHOPAL-SONAGIRI"
    },
    {
        "City": "BHOPAL",
        "Visiting City": "JABALPUR"
    },
    {
        "City": "BANGALORE"
    },
    {
        "City": "BANGALORE",
        "Visiting City": "KASTURBA ROAD"
    },
    {
        "City": "BANGALORE",
        "Visiting City": "KORAMANGALA"
    },
    {
        "City": "BANGALORE",
        "Visiting City": "YELAHANKA"
    },
    {
        "City": "BANGALORE",
        "Visiting City": "WHITEFIELD"
    },
    {
        "City": "BANGALORE",
        "Visiting City": "TUMKUR"
    },
    {
        "City": "BANGALORE",
        "Visiting City": "SARJAPUR ROAD"
    },
    {
        "City": "BANGALORE",
        "Visiting City": "SAHAKARANAGAR"
    },
    {
        "City": "BANGALORE",
        "Visiting City": "RAJAMAHAL VILAS EXTENSION"
    },
    {
        "City": "BANGALORE",
        "Visiting City": "RAJAJI NAGAR"
    },
    {
        "City": "BANGALORE",
        "Visiting City": "PANJIM"
    },
    {
        "City": "BANGALORE",
        "Visiting City": "MARGAO"
    },
    {
        "City": "BANGALORE",
        "Visiting City": "MARATHAHALLI"
    },
    {
        "City": "BANGALORE",
        "Visiting City": "KENGERI"
    },
    {
        "City": "BANGALORE",
        "Visiting City": "KANAKPURA ROAD"
    },
    {
        "City": "BANGALORE",
        "Visiting City": "KALYANNAGAR"
    },
    {
        "City": "BANGALORE",
        "Visiting City": "JAYANAGAR"
    },
    {
        "City": "BANGALORE",
        "Visiting City": "HUBLI"
    },
    {
        "City": "BANGALORE",
        "Visiting City": "HOSUR"
    },
    {
        "City": "BANGALORE",
        "Visiting City": "GULBARGA"
    },
    {
        "City": "BANGALORE",
        "Visiting City": "ELECTRONICS CITY"
    },
    {
        "City": "BANGALORE",
        "Visiting City": "DAVANAGERE"
    },
    {
        "City": "BANGALORE",
        "Visiting City": "BELGAUM"
    },
    {
        "City": "BANGALORE",
        "Visiting City": "BANGALORE MAHADEVAPURA"
    },
    {
        "City": "CHANDIGARH"
    },
    {
        "City": "CHANDIGARH",
        "Visiting City": "ABOHAR"
    },
    {
        "City": "CHANDIGARH",
        "Visiting City": "BHIWANI"
    },
    {
        "City": "CHANDIGARH",
        "Visiting City": "JIND"
    },
    {
        "City": "CHANDIGARH",
        "Visiting City": "MADHYA MARG"
    },
    {
        "City": "CHANDIGARH",
        "Visiting City": "SANGRUR"
    },
    {
        "City": "CHANDIGARH",
        "Visiting City": "ZIRAKPUR"
    },
    {
        "City": "CHANDIGARH",
        "Visiting City": "SIRSA"
    },
    {
        "City": "CHANDIGARH",
        "Visiting City": "YAMUNA NAGAR"
    },
    {
        "City": "CHANDIGARH",
        "Visiting City": "SHIMLA"
    },
    {
        "City": "CHANDIGARH",
        "Visiting City": "ROPAR"
    },
    {
        "City": "CHANDIGARH",
        "Visiting City": "HISSAR"
    },
    {
        "City": "CHANDIGARH",
        "Visiting City": "ROHTAK"
    },
    {
        "City": "CHANDIGARH",
        "Visiting City": "PATIALA"
    },
    {
        "City": "CHANDIGARH",
        "Visiting City": "PATHANKHOT"
    },
    {
        "City": "CHANDIGARH",
        "Visiting City": "PANIPAT"
    },
    {
        "City": "CHANDIGARH",
        "Visiting City": "PANCHKULA SEC 20"
    },
    {
        "City": "CHANDIGARH",
        "Visiting City": "PANCHKULA"
    },
    {
        "City": "CHANDIGARH",
        "Visiting City": "MOHALI"
    },
    {
        "City": "CHANDIGARH",
        "Visiting City": "KURUKSHETRA"
    },
    {
        "City": "CHANDIGARH",
        "Visiting City": "KHARAR"
    },
    {
        "City": "CHANDIGARH",
        "Visiting City": "KARNAL"
    },
    {
        "City": "CHANDIGARH",
        "Visiting City": "KAITHAL"
    },
    {
        "City": "CHANDIGARH",
        "Visiting City": "CHANDIGARH SECTOR 41"
    },
    {
        "City": "CHANDIGARH",
        "Visiting City": "BATHINDA"
    },
    {
        "City": "CHANDIGARH",
        "Visiting City": "AMRITSAR"
    },
    {
        "City": "CHANDIGARH",
        "Visiting City": "AMBALA"
    },
    {
        "City": "BHUBANESHWAR"
    },
    {
        "City": "BHUBANESHWAR",
        "Visiting City": "MASTER CANTEEN"
    },
    {
        "City": "BHUBANESHWAR",
        "Visiting City": "ROURKELA"
    },
    {
        "City": "BHUBANESHWAR",
        "Visiting City": "PATIA"
    },
    {
        "City": "BHUBANESHWAR",
        "Visiting City": "JAJPUR ROAD"
    },
    {
        "City": "BHUBANESHWAR",
        "Visiting City": "CUTTACK"
    },
    {
        "City": "BHUBANESHWAR",
        "Visiting City": "BERHAMPUR"
    },
    {
        "City": "BHUBANESHWAR",
        "Visiting City": "ANGUL"
    },
    {
        "City": "GUWAHATI"
    },
    {
        "City": "GUWAHATI",
        "Visiting City": "AGARTALA"
    },
    {
        "City": "GUWAHATI",
        "Visiting City": "CHENIKUTHI"
    },
    {
        "City": "GUWAHATI",
        "Visiting City": "G S ROAD"
    },
    {
        "City": "GUWAHATI",
        "Visiting City": "JORHAT"
    },
    {
        "City": "GUWAHATI",
        "Visiting City": "SILCHAR"
    },
    {
        "City": "HYDERABAD"
    },
    {
        "City": "HYDERABAD",
        "Visiting City": "A.S.RAO NAGAR"
    },
    {
        "City": "HYDERABAD",
        "Visiting City": "BASHEER BAGH"
    },
    {
        "City": "HYDERABAD",
        "Visiting City": "DILSUKHNAGAR"
    },
    {
        "City": "HYDERABAD",
        "Visiting City": "GACHIBOWLI"
    },
    {
        "City": "HYDERABAD",
        "Visiting City": "JUBILEE HILLS"
    },
    {
        "City": "HYDERABAD",
        "Visiting City": "KARIMNAGAR"
    },
    {
        "City": "HYDERABAD",
        "Visiting City": "KHAMMAM"
    },
    {
        "City": "HYDERABAD",
        "Visiting City": "KOMPALLY"
    },
    {
        "City": "HYDERABAD",
        "Visiting City": "KONDAPUR"
    },
    {
        "City": "HYDERABAD",
        "Visiting City": "KUKATPALLY"
    },
    {
        "City": "HYDERABAD",
        "Visiting City": "MADHAPUR"
    },
    {
        "City": "HYDERABAD",
        "Visiting City": "MAHBOOBNAGAR"
    },
    {
        "City": "HYDERABAD",
        "Visiting City": "NALGONDA"
    },
    {
        "City": "HYDERABAD",
        "Visiting City": "NIZAMABAD"
    },
    {
        "City": "HYDERABAD",
        "Visiting City": "R C PURAM"
    },
    {
        "City": "HYDERABAD",
        "Visiting City": "SANGAREDDY"
    },
    {
        "City": "HYDERABAD",
        "Visiting City": "SURYAPET"
    },
    {
        "City": "HYDERABAD",
        "Visiting City": "TARNAKA"
    },
    {
        "City": "HYDERABAD",
        "Visiting City": "WARANGAL"
    },
    {
        "City": "INDORE"
    },
    {
        "City": "INDORE",
        "Visiting City": "DEWAS"
    },
    {
        "City": "INDORE",
        "Visiting City": "KHANDWA"
    },
    {
        "City": "INDORE",
        "Visiting City": "MG ROAD"
    },
    {
        "City": "INDORE",
        "Visiting City": "NEEMUCH"
    },
    {
        "City": "INDORE",
        "Visiting City": "PITHAMPUR"
    },
    {
        "City": "INDORE",
        "Visiting City": "RAJENDRA NAGAR"
    },
    {
        "City": "INDORE",
        "Visiting City": "RATLAM"
    },
    {
        "City": "INDORE",
        "Visiting City": "UJJAIN"
    },
    {
        "City": "INDORE",
        "Visiting City": "VIJAY NAGAR"
    },
    {
        "City": "JAIPUR"
    },
    {
        "City": "JAIPUR",
        "Visiting City": "AJMER"
    },
    {
        "City": "JAIPUR",
        "Visiting City": "ALWAR"
    },
    {
        "City": "JAIPUR",
        "Visiting City": "BEAWAR"
    },
    {
        "City": "JAIPUR",
        "Visiting City": "BHAGWANDAS ROAD"
    },
    {
        "City": "JAIPUR",
        "Visiting City": "BHILWARA"
    },
    {
        "City": "JAIPUR",
        "Visiting City": "BHIWADI"
    },
    {
        "City": "JAIPUR",
        "Visiting City": "BIKANER"
    },
    {
        "City": "JAIPUR",
        "Visiting City": "CHITTORGARH"
    },
    {
        "City": "JAIPUR",
        "Visiting City": "GANGA NAGAR"
    },
    {
        "City": "JAIPUR",
        "Visiting City": "JAGATPURA"
    },
    {
        "City": "JAIPUR",
        "Visiting City": "JHUNJUNU"
    },
    {
        "City": "JAIPUR",
        "Visiting City": "JODHPUR"
    },
    {
        "City": "JAIPUR",
        "Visiting City": "KOTA"
    },
    {
        "City": "JAIPUR",
        "Visiting City": "MANSAROVAR"
    },
    {
        "City": "JAIPUR",
        "Visiting City": "NEEMRANA"
    },
    {
        "City": "JAIPUR",
        "Visiting City": "PALI"
    },
    {
        "City": "JAIPUR",
        "Visiting City": "REWARI"
    },
    {
        "City": "JAIPUR",
        "Visiting City": "SIKAR"
    },
    {
        "City": "JAIPUR",
        "Visiting City": "UDAIPUR"
    },
    {
        "City": "JAIPUR",
        "Visiting City": "VAISHALI NAGAR"
    },
    {
        "City": "JAIPUR",
        "Visiting City": "VIDHYADHAR NAGAR"
    },
    {
        "City": "KANPUR"
    },
    {
        "City": "KANPUR",
        "Visiting City": "ALLAHABAD"
    },
    {
        "City": "KANPUR",
        "Visiting City": "ASHOK NAGAR"
    },
    {
        "City": "KANPUR",
        "Visiting City": "CIVIL LINES"
    },
    {
        "City": "KANPUR",
        "Visiting City": "UNNAO"
    },
    {
        "City": "KOCHI"
    },
    {
        "City": "KOCHI",
        "Visiting City": "ALAPPUZHA"
    },
    {
        "City": "KOCHI",
        "Visiting City": "ALUVA"
    },
    {
        "City": "KOCHI",
        "Visiting City": "ANGAMALY"
    },
    {
        "City": "KOCHI",
        "Visiting City": "CALICUT"
    },
    {
        "City": "KOCHI",
        "Visiting City": "CALICUT 2"
    },
    {
        "City": "KOCHI",
        "Visiting City": "IRINJALAKUDA"
    },
    {
        "City": "KOCHI",
        "Visiting City": "KAKKANAD"
    },
    {
        "City": "KOCHI",
        "Visiting City": "KALAMASSERRY"
    },
    {
        "City": "KOCHI",
        "Visiting City": "KANHANGAD"
    },
    {
        "City": "KOCHI",
        "Visiting City": "KANNUR"
    },
    {
        "City": "KOCHI",
        "Visiting City": "KOTTAYAM"
    },
    {
        "City": "KOCHI",
        "Visiting City": "KUNNAMKULAM"
    },
    {
        "City": "KOCHI",
        "Visiting City": "M G ROAD"
    },
    {
        "City": "KOCHI",
        "Visiting City": "MALAPPURAM"
    },
    {
        "City": "KOCHI",
        "Visiting City": "MUVATTUPUZHA"
    },
    {
        "City": "KOCHI",
        "Visiting City": "PALA"
    },
    {
        "City": "KOCHI",
        "Visiting City": "PALARIVATTOM"
    },
    {
        "City": "KOCHI",
        "Visiting City": "PERINTHALMANNA"
    },
    {
        "City": "KOCHI",
        "Visiting City": "THIRUVALLA"
    },
    {
        "City": "KOCHI",
        "Visiting City": "TRICHUR"
    },
    {
        "City": "KOCHI",
        "Visiting City": "TRIPUNITHURA"
    },
    {
        "City": "KOLKATA"
    },
    {
        "City": "KOLKATA",
        "Visiting City": "B T ROAD"
    },
    {
        "City": "KOLKATA",
        "Visiting City": "BEHALA"
    },
    {
        "City": "KOLKATA",
        "Visiting City": "BROOKE HOUSE"
    },
    {
        "City": "KOLKATA",
        "Visiting City": "CHANDANNAGORE"
    },
    {
        "City": "KOLKATA",
        "Visiting City": "COOCH BEHAR"
    },
    {
        "City": "KOLKATA",
        "Visiting City": "COOKE & KELVY"
    },
    {
        "City": "KOLKATA",
        "Visiting City": "DESHAPRIYA PARK"
    },
    {
        "City": "KOLKATA",
        "Visiting City": "DHANBAD"
    },
    {
        "City": "KOLKATA",
        "Visiting City": "DURGAPUR"
    },
    {
        "City": "KOLKATA",
        "Visiting City": "GARIA"
    },
    {
        "City": "KOLKATA",
        "Visiting City": "HOWRAH"
    },
    {
        "City": "KOLKATA",
        "Visiting City": "JAMSHEDPUR"
    },
    {
        "City": "KOLKATA",
        "Visiting City": "JEEVAN DEEP"
    },
    {
        "City": "KOLKATA",
        "Visiting City": "MANGOE LANE"
    },
    {
        "City": "KOLKATA",
        "Visiting City": "RANCHI"
    },
    {
        "City": "KOLKATA",
        "Visiting City": "SALT LAKE"
    },
    {
        "City": "KOLKATA",
        "Visiting City": "SILIGURI"
    },
    {
        "City": "KOLKATA",
        "Visiting City": "VIP ROAD"
    },
    {
        "City": "LUCKNOW"
    },
    {
        "City": "LUCKNOW",
        "Visiting City": "ALIGANJ"
    },
    {
        "City": "LUCKNOW",
        "Visiting City": "ALIGARH"
    },
    {
        "City": "LUCKNOW",
        "Visiting City": "ASHOK MARG"
    },
    {
        "City": "LUCKNOW",
        "Visiting City": "BAREILLY"
    },
    {
        "City": "LUCKNOW",
        "Visiting City": "BULANDSHAHR"
    },
    {
        "City": "LUCKNOW",
        "Visiting City": "FAIZABAD"
    },
    {
        "City": "LUCKNOW",
        "Visiting City": "GOMTINAGAR"
    },
    {
        "City": "LUCKNOW",
        "Visiting City": "GORAKHPUR"
    },
    {
        "City": "LUCKNOW",
        "Visiting City": "JHANSI"
    },
    {
        "City": "LUCKNOW",
        "Visiting City": "MORADABAD"
    },
    {
        "City": "LUCKNOW",
        "Visiting City": "PILIBHIT"
    },
    {
        "City": "LUCKNOW",
        "Visiting City": "RAEBARELI ROAD"
    },
    {
        "City": "LUCKNOW",
        "Visiting City": "RAIBARELI"
    },
    {
        "City": "LUCKNOW",
        "Visiting City": "VARANASI"
    },
    {
        "City": "LUDHIANA"
    },
    {
        "City": "LUDHIANA",
        "Visiting City": "FEROZEPUR"
    },
    {
        "City": "LUDHIANA",
        "Visiting City": "HOSHIARPUR"
    },
    {
        "City": "LUDHIANA",
        "Visiting City": "JALANDHAR"
    },
    {
        "City": "LUDHIANA",
        "Visiting City": "LUDHIANA2"
    },
    {
        "City": "LUDHIANA",
        "Visiting City": "MOGA"
    },
    {
        "City": "LUDHIANA",
        "Visiting City": "PAKHOWAL ROAD"
    },
    {
        "City": "MADURAI (KK NAGAR)"
    },
    {
        "City": "MADURAI (KK NAGAR)",
        "Visiting City": "BHEL ROAD (THIRUVERUMBUR)"
    },
    {
        "City": "MADURAI (KK NAGAR)",
        "Visiting City": "DINDIGUL"
    },
    {
        "City": "MADURAI (KK NAGAR)",
        "Visiting City": "K K NAGAR"
    },
    {
        "City": "MADURAI (KK NAGAR)",
        "Visiting City": "KARAIKUDI"
    },
    {
        "City": "MADURAI (KK NAGAR)",
        "Visiting City": "MADURAI"
    },
    {
        "City": "MADURAI (KK NAGAR)",
        "Visiting City": "THIRUCHIRAPALLI"
    },
    {
        "City": "MUMBAI"
    },
    {
        "City": "MUMBAI",
        "Visiting City": "AMBERNATH"
    },
    {
        "City": "MUMBAI",
        "Visiting City": "LOWER PAREL - RECOVERY"
    },
    {
        "City": "MUMBAI",
        "Visiting City": "ANDHERI KURLA ROAD"
    },
    {
        "City": "MUMBAI",
        "Visiting City": "ANDHERI-E"
    },
    {
        "City": "MUMBAI",
        "Visiting City": "ANDHERI-W"
    },
    {
        "City": "MUMBAI",
        "Visiting City": "BADLAPUR"
    },
    {
        "City": "MUMBAI",
        "Visiting City": "BANDRA KURLA COMPLEX"
    },
    {
        "City": "MUMBAI",
        "Visiting City": "BHIVANDI -DEPOSIT DEPT STORAGE"
    },
    {
        "City": "MUMBAI",
        "Visiting City": "BOISAR"
    },
    {
        "City": "MUMBAI",
        "Visiting City": "BORIVALI  (E)"
    },
    {
        "City": "MUMBAI",
        "Visiting City": "BORIVLI"
    },
    {
        "City": "MUMBAI",
        "Visiting City": "CHEMBUR"
    },
    {
        "City": "MUMBAI",
        "Visiting City": "DOMBIVLI"
    },
    {
        "City": "MUMBAI",
        "Visiting City": "GOREGAON"
    },
    {
        "City": "MUMBAI",
        "Visiting City": "HUL HOUSE - CORP OFFICE"
    },
    {
        "City": "MUMBAI",
        "Visiting City": "KALYAN"
    },
    {
        "City": "MUMBAI",
        "Visiting City": "KARJAT"
    },
    {
        "City": "MUMBAI",
        "Visiting City": "KHARGHAR"
    },
    {
        "City": "MUMBAI",
        "Visiting City": "KHARGHAR 2"
    },
    {
        "City": "MUMBAI",
        "Visiting City": "KOPARKHAIRANE"
    },
    {
        "City": "MUMBAI",
        "Visiting City": "MALAD"
    },
    {
        "City": "MUMBAI",
        "Visiting City": "MIRA ROAD"
    },
    {
        "City": "MUMBAI",
        "Visiting City": "MULUND"
    },
    {
        "City": "MUMBAI",
        "Visiting City": "PANVEL"
    },
    {
        "City": "MUMBAI",
        "Visiting City": "PANVEL 2"
    },
    {
        "City": "MUMBAI",
        "Visiting City": "PAREL"
    },
    {
        "City": "MUMBAI",
        "Visiting City": "PAREL EAST"
    },
    {
        "City": "MUMBAI",
        "Visiting City": "SEAWOODS"
    },
    {
        "City": "MUMBAI",
        "Visiting City": "THANE"
    },
    {
        "City": "MUMBAI",
        "Visiting City": "THANE - GHODBUNDER ROAD"
    },
    {
        "City": "MUMBAI",
        "Visiting City": "VASAI WEST"
    },
    {
        "City": "MUMBAI",
        "Visiting City": "VASHI"
    },
    {
        "City": "MUMBAI",
        "Visiting City": "VIKHROLI"
    },
    {
        "City": "MUMBAI",
        "Visiting City": "VIKAS COMPLEX-THANE-W"
    },
    {
        "City": "MUMBAI",
        "Visiting City": "VIRAR"
    },
    {
        "City": "MUMBAI",
        "Visiting City": "MALAD - DEPOSIT"
    },
    {
        "City": "MYSORE"
    },
    {
        "City": "MYSORE",
        "Visiting City": "MANGALORE"
    },
    {
        "City": "MYSORE",
        "Visiting City": "MYSORE VIJAYNAGAR"
    },
    {
        "City": "NAGPUR"
    },
    {
        "City": "NAGPUR",
        "Visiting City": "AKOLA"
    },
    {
        "City": "NAGPUR",
        "Visiting City": "AMRAVATI"
    },
    {
        "City": "NAGPUR",
        "Visiting City": "BULDHANA"
    },
    {
        "City": "NAGPUR",
        "Visiting City": "C.A. ROAD NAGPUR"
    },
    {
        "City": "NAGPUR",
        "Visiting City": "CHANDRAPUR"
    },
    {
        "City": "NAGPUR",
        "Visiting City": "CIVIL LINES"
    },
    {
        "City": "NAGPUR",
        "Visiting City": "KADBI CHOWK"
    },
    {
        "City": "NAGPUR",
        "Visiting City": "KATOL"
    },
    {
        "City": "NAGPUR",
        "Visiting City": "KHAMGAON"
    },
    {
        "City": "NAGPUR",
        "Visiting City": "KHAMLA OFFICE"
    },
    {
        "City": "NAGPUR",
        "Visiting City": "WARDHA"
    },
    {
        "City": "NAGPUR",
        "Visiting City": "YAVATMAL"
    },
    {
        "City": "NEW DELHI"
    },
    {
        "City": "NEW DELHI",
        "Visiting City": "AGRA"
    },
    {
        "City": "NEW DELHI",
        "Visiting City": "AGRA 2"
    },
    {
        "City": "NEW DELHI",
        "Visiting City": "BAHADURGARH"
    },
    {
        "City": "NEW DELHI",
        "Visiting City": "CONNAUGHT PLACE"
    },
    {
        "City": "NEW DELHI",
        "Visiting City": "DWARKA"
    },
    {
        "City": "NEW DELHI",
        "Visiting City": "FARIDABAD"
    },
    {
        "City": "NEW DELHI",
        "Visiting City": "FIROZABAD"
    },
    {
        "City": "NEW DELHI",
        "Visiting City": "GHAZIABAD"
    },
    {
        "City": "NEW DELHI",
        "Visiting City": "GREATER NOIDA"
    },
    {
        "City": "NEW DELHI",
        "Visiting City": "GUR (SEC 14)"
    },
    {
        "City": "NEW DELHI",
        "Visiting City": "GURGAON"
    },
    {
        "City": "NEW DELHI",
        "Visiting City": "GURGAON-PALM SQUARE"
    },
    {
        "City": "NEW DELHI",
        "Visiting City": "GWALIOR"
    },
    {
        "City": "NEW DELHI",
        "Visiting City": "HAPUR"
    },
    {
        "City": "NEW DELHI",
        "Visiting City": "INDIA HABITAT CENTRE"
    },
    {
        "City": "NEW DELHI",
        "Visiting City": "JAMMU"
    },
    {
        "City": "NEW DELHI",
        "Visiting City": "MANESAR"
    },
    {
        "City": "NEW DELHI",
        "Visiting City": "MATHURA"
    },
    {
        "City": "NEW DELHI",
        "Visiting City": "MEERUT"
    },
    {
        "City": "NEW DELHI",
        "Visiting City": "MORENA"
    },
    {
        "City": "NEW DELHI",
        "Visiting City": "MUNIRKA"
    },
    {
        "City": "NEW DELHI",
        "Visiting City": "NOIDA"
    },
    {
        "City": "NEW DELHI",
        "Visiting City": "NOIDA 2"
    },
    {
        "City": "NEW DELHI",
        "Visiting City": "NOIDA EXTENSION"
    },
    {
        "City": "NEW DELHI",
        "Visiting City": "ROHINI"
    },
    {
        "City": "NEW DELHI",
        "Visiting City": "SONEPAT"
    },
    {
        "City": "NEW DELHI",
        "Visiting City": "SRINAGAR"
    },
    {
        "City": "NEW DELHI",
        "Visiting City": "UDHAMPUR"
    },
    {
        "City": "NEW DELHI",
        "Visiting City": "VAISHALI"
    },
    {
        "City": "NEW DELHI",
        "Visiting City": "VIKASPURI"
    },
    {
        "City": "PATNA"
    },
    {
        "City": "PATNA",
        "Visiting City": "GAYA"
    },
    {
        "City": "PATNA",
        "Visiting City": "MUZAFFARPUR"
    },
    {
        "City": "PATNA",
        "Visiting City": "SAGUNA MORE-PATNA"
    },
    {
        "City": "PATNA",
        "Visiting City": "SOUTH GANDHI MAIDAN"
    },
    {
        "City": "RAIPUR"
    },
    {
        "City": "RAIPUR",
        "Visiting City": "BHILAI"
    },
    {
        "City": "RAIPUR",
        "Visiting City": "DHAMTARI"
    },
    {
        "City": "RAIPUR",
        "Visiting City": "KORBA"
    },
    {
        "City": "RAIPUR",
        "Visiting City": "RAJNANDGAON"
    },
    {
        "City": "RAIPUR",
        "Visiting City": "SHANKAR NAGAR"
    },
    {
        "City": "RAIPUR",
        "Visiting City": "BILASPUR"
    },
    {
        "City": "RAIPUR",
        "Visiting City": "RAIGARH"
    },
    {
        "City": "RAIPUR",
        "Visiting City": "SUNDER NAGAR"
    },
    {
        "City": "RAJKOT"
    },
    {
        "City": "RAJKOT",
        "Visiting City": "RAJKOT"
    },
    {
        "City": "SURAT"
    },
    {
        "City": "SURAT",
        "Visiting City": "ADAJAN"
    },
    {
        "City": "SURAT",
        "Visiting City": "BARDOLI"
    },
    {
        "City": "SURAT",
        "Visiting City": "CITY LIGHT - SURAT"
    },
    {
        "City": "SURAT",
        "Visiting City": "MAJURA GATE - SURAT"
    },
    {
        "City": "SURAT",
        "Visiting City": "SILVASSA"
    },
    {
        "City": "SURAT",
        "Visiting City": "VARACHHA"
    },
    {
        "City": "SURAT",
        "Visiting City": "VAPI"
    },
    {
        "City": "TRIVANDRUM"
    },
    {
        "City": "TRIVANDRUM",
        "Visiting City": "KAZHAKUTTAM"
    },
    {
        "City": "TRIVANDRUM",
        "Visiting City": "VAZHUTHACAUD"
    },
    {
        "City": "TRIVANDRUM",
        "Visiting City": "NAGERCOIL"
    },
    {
        "City": "TRIVANDRUM",
        "Visiting City": "KOLLAM"
    },
    {
        "City": "TRIVANDRUM",
        "Visiting City": "KOTTARAKKARA"
    },
    {
        "City": "TRIVANDRUM",
        "Visiting City": "TUTICORIN"
    },
    {
        "City": "TRIVANDRUM",
        "Visiting City": "TIRUNELVELI"
    },
    {
        "City": "TRIVANDRUM",
        "Visiting City": "MARTHANDAM"
    },
    {
        "City": "TRIVANDRUM",
        "Visiting City": "TENKASI"
    },
    {
        "City": "TRIVANDRUM",
        "Visiting City": "TECHNOPARK"
    },
    {
        "City": "TRIVANDRUM",
        "Visiting City": "MAVELIKKARA"
    },
    {
        "City": "TRIVANDRUM",
        "Visiting City": "PATHANAMTHITTA"
    },
    {
        "City": "TRIVANDRUM",
        "Visiting City": "NEMOM"
    },
    {
        "City": "TRIVANDRUM",
        "Visiting City": "MEDICAL COLLEGE"
    },
    {
        "City": "VIJAYAWADA"
    },
    {
        "City": "VIJAYAWADA",
        "Visiting City": "BHIMAVARAM"
    },
    {
        "City": "VIJAYAWADA",
        "Visiting City": "KADAPA"
    },
    {
        "City": "VIJAYAWADA",
        "Visiting City": "SRI HARI TOWERNAGPUR"
    },
    {
        "City": "VIJAYAWADA",
        "Visiting City": "KAKINADA"
    },
    {
        "City": "VIJAYAWADA",
        "Visiting City": "KURNOOL"
    },
    {
        "City": "VIJAYAWADA",
        "Visiting City": "NELLORE"
    },
    {
        "City": "VIJAYAWADA",
        "Visiting City": "ONGOLE"
    },
    {
        "City": "VIJAYAWADA",
        "Visiting City": "RAJAHMUNDRY"
    },
    {
        "City": "VIJAYAWADA",
        "Visiting City": "TIRUPATI"
    },
    {
        "City": "VIJAYAWADA",
        "Visiting City": "ELURU"
    },
    {
        "City": "VIJAYAWADA",
        "Visiting City": "GOLLAPUDI"
    },
    {
        "City": "VIJAYAWADA",
        "Visiting City": "GUNTUR"
    },
    {
        "City": "VIJAYAWADA",
        "Visiting City": "ANANTAPUR"
    },
    {
        "City": "VISHAKAPATNAM"
    },
    {
        "City": "VISHAKAPATNAM",
        "Visiting City": "GOPALAPATNAM"
    },
    {
        "City": "VISHAKAPATNAM",
        "Visiting City": "SIRIPURAM"
    },
    {
        "City": "VISHAKAPATNAM",
        "Visiting City": "VIZIANAGARAM"
    },
    {
        "City": "VISHAKAPATNAM",
        "Visiting City": "GAJUWAKA"
    },
    {
        "City": "NASIK"
    },
    {
        "City": "NASIK",
        "Visiting City": "CHALISGAON"
    },
    {
        "City": "NASIK",
        "Visiting City": "GODHRA"
    },
    {
        "City": "NASIK",
        "Visiting City": "SHARANPUR LINK ROAD"
    },
    {
        "City": "NASIK",
        "Visiting City": "SINNAR"
    },
    {
        "City": "NASIK",
        "Visiting City": "PANCHAVATI"
    },
    {
        "City": "NASIK",
        "Visiting City": "NASHIK ROAD"
    },
    {
        "City": "NASIK",
        "Visiting City": "NANDURBAR"
    },
    {
        "City": "NASIK",
        "Visiting City": "INDIRA NAGAR"
    },
    {
        "City": "NASIK",
        "Visiting City": "DHULE"
    },
    {
        "City": "NASIK",
        "Visiting City": "AMALNER"
    },
    {
        "City": "NASIK",
        "Visiting City": "AHMEDNAGAR"
    },
    {
        "City": "NASIK",
        "Visiting City": "JALGAON"
    },
    {
        "City": "VADODARA"
    },
    {
        "City": "VADODARA",
        "Visiting City": "ANAND"
    },
    {
        "City": "VADODARA",
        "Visiting City": "TRIDENT RACE COURSE"
    },
    {
        "City": "VADODARA",
        "Visiting City": "ANKLESHWAR"
    },
    {
        "City": "VADODARA",
        "Visiting City": "BHARUCH"
    },
    {
        "City": "VADODARA",
        "Visiting City": "BHAYLI"
    },
    {
        "City": "VADODARA",
        "Visiting City": "MODASA"
    },
    {
        "City": "VADODARA",
        "Visiting City": "NADIAD"
    },
    {
        "City": "VADODARA",
        "Visiting City": "SAMA"
    },
    {
        "City": "VADODARA",
        "Visiting City": "WAGHODIA"
    },
    {
        "City": "PUNE"
    },
    {
        "City": "PUNE",
        "Visiting City": "BANER ROAD"
    },
    {
        "City": "PUNE",
        "Visiting City": "BARAMATI"
    },
    {
        "City": "PUNE",
        "Visiting City": "ICHALKARANJI"
    },
    {
        "City": "PUNE",
        "Visiting City": "CAMP"
    },
    {
        "City": "PUNE",
        "Visiting City": "CHAKAN"
    },
    {
        "City": "PUNE",
        "Visiting City": "CHINCHWAD"
    },
    {
        "City": "PUNE",
        "Visiting City": "CHIPLUN"
    },
    {
        "City": "PUNE",
        "Visiting City": "HADAPSAR"
    },
    {
        "City": "PUNE",
        "Visiting City": "KOLHAPUR"
    },
    {
        "City": "PUNE",
        "Visiting City": "KOTHRUD"
    },
    {
        "City": "PUNE",
        "Visiting City": "RATNAGIRI"
    },
    {
        "City": "PUNE",
        "Visiting City": "SANGLI"
    },
    {
        "City": "PUNE",
        "Visiting City": "SATARA"
    },
    {
        "City": "PUNE",
        "Visiting City": "SINHAGAD ROAD"
    },
    {
        "City": "PUNE",
        "Visiting City": "WAKAD"
    },
    {
        "City": "PUNE",
        "Visiting City": "VISHRANTWADI"
    },
    {
        "City": "PUNE",
        "Visiting City": "LATUR"
    },
    {
        "City": "PUNE",
        "Visiting City": "RAVET"
    },
    {
        "City": "PUNE",
        "Visiting City": "SOLAPUR"
    },
    {
        "City": "PUNE",
        "Visiting City": "NAGAR ROAD"
    },
    {
        "City": "AHMEDABAD"
    },
    {
        "City": "AHMEDABAD",
        "Visiting City": "NAVRANGPURA"
    },
    {
        "City": "AHMEDABAD",
        "Visiting City": "BHAVNAGAR"
    },
    {
        "City": "AHMEDABAD",
        "Visiting City": "GANDHIDHAM"
    },
    {
        "City": "AHMEDABAD",
        "Visiting City": "GANDHINAGAR"
    },
    {
        "City": "AHMEDABAD",
        "Visiting City": "JAMNAGAR"
    },
    {
        "City": "AHMEDABAD",
        "Visiting City": "MANINAGAR"
    },
    {
        "City": "AHMEDABAD",
        "Visiting City": "MEHSANA"
    },
    {
        "City": "AHMEDABAD",
        "Visiting City": "NIKOL"
    },
    {
        "City": "AHMEDABAD",
        "Visiting City": "SATELLITE"
    },
    {
        "City": "AHMEDABAD",
        "Visiting City": "SCIENCE CITY"
    },
    {
        "City": "AHMEDABAD",
        "Visiting City": "ZUNDAL"
    }
];


getQaWalkInCSV.getQaWalkInJSON = function () {
    var getQaWalkInVisitUsCity = {};
    getQaWalkInARR.forEach(function (eachData) {
        var city = eachData.City.toUpperCase();
        var visitingCity = eachData["Visiting City"];
        if (getQaWalkInVisitUsCity[city]) {
            if (visitingCity) {
                getQaWalkInVisitUsCity[city].push(visitingCity.toUpperCase())
            }
        } else {
            if (visitingCity) {
                getQaWalkInVisitUsCity[city] = [visitingCity.toUpperCase()]
            }
        }
    })
    return getQaWalkInVisitUsCity;
}
export default getQaWalkInCSV;