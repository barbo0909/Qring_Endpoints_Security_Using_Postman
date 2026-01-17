const BASE_URL = "https://test.qring.net/api";

const endpoints = [
  {
    label: "Login",
    method: "POST",
    url: `${BASE_URL}/Authentication/Login`,
    data: {
      username: "barbarosdonmez@gmail.com",
      password: "Aa1234567."
    }
  },
  /*{
    label: "Logout",
    method: "POST",
    url: `${BASE_URL}/Authentication/Logout`,
    data: {
      username: "barbarosdonmez@gmail.com",
      password: "Aa1234567."
    }
  },*/
  {
    label: "Reset Password",
    method: "POST",
    url: `${BASE_URL}/Authentication/ResetPassword`,
    data: {
      code: "MW1Tcmg3MHQ=",
      password: "Aa1234567.",
    }
  },
  {
    label: "Refresh Token",
    method: "POST",
    url: `${BASE_URL}/Authentication/RefreshToken`,
    data: {
      token: "9quA+PGuyvUW/AnTLDZddokErd7DD8+/J2l51odeBRfP060obKtrkAXz8iIbHXYx2jh6gwECOo9/BzwrvauPtQ=="
    }
  },
  {
    label: "Revoke Token",
    method: "POST",
    url: `${BASE_URL}/Authentication/RevokeToken`,
    data: {
      token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9uYW1lIjoiMTEwNCIsImh0dHA6Ly9zY2hlbWFzLnhtbHNvYXAub3JnL3dzLzIwMDUvMDUvaWRlbnRpdHkvY2xhaW1zL25hbWVpZGVudGlmaWVyIjoiYmFyYmFyb3Nkb25tZXpAZ21haWwuY29tIiwiaHR0cDovL3NjaGVtYXMueG1sc29hcC5vcmcvd3MvMjAwNS8wNS9pZGVudGl0eS9jbGFpbXMvc2lkIjoiMzg1OTkiLCJodHRwOi8vc2NoZW1hcy5taWNyb3NvZnQuY29tL3dzLzIwMDgvMDYvaWRlbnRpdHkvY2xhaW1zL3VzZXJkYXRhIjoie1wiSWRcIjoxMTA0LFwiRW1haWxcIjpcImJhcmJhcm9zZG9ubWV6QGdtYWlsLmNvbVwiLFwiTmFtZVwiOlwiYmFyYmFyb3NcIixcIlN1cm5hbWVcIjpcImTDtm5tZXpcIixcIlVzZXJUeXBlXCI6NCxcIlVzZXJEZXZpY2VzXCI6W3tcIkRldmljZUlkXCI6MTE3OCxcIlVzZXJJZFwiOjExMDR9LHtcIkRldmljZUlkXCI6MTE3OSxcIlVzZXJJZFwiOjExMDR9XSxcIkxhbmd1YWdlXCI6XCJ0clwiLFwic2Vzc2lvbklkXCI6XCIzODU5OVwiLFwiRmFtaWx5R3JvdXBJZFwiOm51bGwsXCJTdWJzY3JpcHRpb25FbmREYXRlXCI6XCIyMDI1LTA4LTE0VDEwOjM0OjIzLjJcIixcIlN1YnNjcmlwdGlvblR5cGVJZFwiOjEsXCJEZWFsZXJJZFwiOjEsXCJJc0dpZnRVc2VyXCI6dHJ1ZX0iLCJzdWIiOiIxMTA0IiwianRpIjoiNmEzYzNkMWQtNTAyYS00NmUxLWI3ODctMWVjYmEzZDZiZWYyIiwicm9vbSI6IioiLCJodHRwOi8vc2NoZW1hcy5taWNyb3NvZnQuY29tL3dzLzIwMDgvMDYvaWRlbnRpdHkvY2xhaW1zL3JvbGUiOiJVc2VyIiwiVXNlclR5cGUiOiI0IiwibmJmIjoxNzU1MDAwNDY2LCJleHAiOjE3NTUwODY4NjYsImlzcyI6ImFybmlkbyIsImF1ZCI6ImFybmlkbyJ9.gG0VuJ2HEi8Bnu3DdO4JkT4JAIUHEg4699WCgN04fnA"
    }
  },
  {
    label: "Create ArnidoToken For Guest",
    method: "POST",
    url: `${BASE_URL}/Authentication/CreateArnidoTokenForGuest`,
    data: {

      userName: "barbarosdonmez@gmail.com",
      password: "Aa1234567.",
      deviceUniqueId: "111767E74A27EB4F72DBE674FDE8EC73B8699790CF0A19C66AC67FD600792DE4"
    }
  },
  {
    label: "Forgot Password (Web)",
    method: "POST",
    url: `${BASE_URL}/Authentication/ForgotPasswordWeb`,
    data: {
      email: "barbarosdonmez@gmail.com"
    }
  },
  {
    label: "Forgot Password",
    method: "POST",
    url: `${BASE_URL}/Authentication/ForgotPassword`,
    data: "barbarosdonmez@gmail.com"
  },
  {
    label: "Change Password",
    method: "POST",
    url: `${BASE_URL}/Authentication/ChangePassword`,
    data: {
      userId: 1104,
      oldPassword: "Aa123456.",
      newPassword: "Aa1234567."
    }
  },
  {
    label: "Activate User",
    method: "POST",
    url: `${BASE_URL}/Authentication/ActivateUser`,
    data: {
      token: ""
    }
  },
  {
    label: "Insert Activity Log",
    method: "POST",
    url: `${BASE_URL}/ActivityLog/InsertActivityLog`,
    data: {
      deviceUniqueId: "111767E74A27EB4F72DBE674FDE8EC73B8699790CF0A19C66AC67FD600792DE4",
      method: "string",
      message: "string",
      isSuccess: true,
      logType: 0,
      switchId: "string",
      outlet: 0
    }
  },
  {
    label: "Get Activity Log",
    method: "POST",
    url: `${BASE_URL}/ActivityLog/GetActivityLog`,
    data: {
      deviceUniqueId: "111767E74A27EB4F72DBE674FDE8EC73B8699790CF0A19C66AC67FD600792DE4",
      pageNumber: 0,
      pageSize: 0
    }
  },
  {
    label: "Get Addresses",
    method: "GET",
    url: `${BASE_URL}/Address/GetAddresses`,
    data: {
    }
  },
  {
    label: "Insert Address",
    method: "POST",
    url: `${BASE_URL}/Address/InsertAddress`,
    data: {
      
      userId: 1104,
      name: "kişisel",
      contactName: "barabrss",
      country: "türkiye",
      city: "antalya",
      address1: "meydankavagı mah."
    }
  },
  {
    label: "Update Address",
    method: "POST",
    url: `${BASE_URL}/Address/UpdateAddress`,
    data: {

     id: 1017,
    userId: 1104,
    name: "iş",
    contactName: "barbu",
    country: "Türkiye",
    city: "string",
    address1: "Meydankavağı mahallesi , 12. Cadde, Ekşioğlu Bayraktar Sitesi C Blok D 21"
    }
  },
  {
    label: "Delete Address",
    method: "POST",
    url: `${BASE_URL}/Address/DeleteAddress`,
    data: 1016
  },
  {
  label: "Get Black List",
  method: "GET",
  url: `${BASE_URL}/BlackList/GetBlackList`,
  params: {
    deviceUniqueId: "111767E74A27EB4F72DBE674FDE8EC73B8699790CF0A19C66AC67FD600792DE4"
  },
  queryOnly: true
},

  {
    label: "Add to BlackList",
    method: "POST",
    url: `${BASE_URL}/BlackList/AddBlackList`,
    data: {
      deviceUniqueId: "111767E74A27EB4F72DBE674FDE8EC73B8699790CF0A19C66AC67FD600792DE4",
      clientIp: "192.168.1.5"
    }
  },
  {
    label: "Remove from BlackList",
    method: "POST",
    url: `${BASE_URL}/BlackList/RemoveBlackList`,
    data: {
      deviceUniqueId: "111767E74A27EB4F72DBE674FDE8EC73B8699790CF0A19C66AC67FD600792DE4",
      clientIp: "192.168.1.5"
    }
  },
  {
    label: "Get Call Info by DeviceId",
    method: "GET",
    url: `${BASE_URL}/Call/GetCallInfoByDeviceId`,
     params: {
    values: JSON.stringify({ deviceUniqueId: "111767E74A27EB4F72DBE674FDE8EC73B8699790CF0A19C66AC67FD600792DE4",
      currentX: 39.9208,
      currentY: 32.851104,
      guestName: "Barbaros",
      clientIp: "192.168.1.1",
      blockId: 1,
      apartmentId: 101,
      apartmentNo: 10})
  }
  },
  {
    label: "Get Residence Apartment Call Info",
    method: "GET",
    url: `${BASE_URL}/Call/GetResidenceApartmentCallInfo`,
    data: {
      deviceUniqueId: "111767E74A27EB4F72DBE674FDE8EC73B8699790CF0A19C66AC67FD600792DE4",
      currentX: 39.9208,
      currentY: 32.851104,
      guestName: "Barbaros",
      clientIp: "192.168.1.1",
      blockId: 1,
      apartmentId: 101,
      apartmentNo: 10
    }
  },
  {
    label: "Call Start",
    method: "GET",
    url: `${BASE_URL}/Call/CallStart`,
    data: {
      deviceUniqueId: "111767E74A27EB4F72DBE674FDE8EC73B8699790CF0A19C66AC67FD600792DE4",
      currentX: 39.9208,
      currentY: 32.851104,
      guestName: "Barbaros",
      clientIp: "192.168.1.1",
      blockId: 1,
      apartmentId: 101,
      apartmentNo: 10
    }
  },
  {
    label: "Call Accepted",
    method: "GET",
    url: `${BASE_URL}/Call/CallAccepted`,
    params: {
      deviceUniqueId: "111767E74A27EB4F72DBE674FDE8EC73B8699790CF0A19C66AC67FD600792DE4"
    }
  },
  {
    label: "Call Rejected",
    method: "GET",
    url: `${BASE_URL}/Call/CallRejected`,
   data: {
      deviceUniqueId: "111767E74A27EB4F72DBE674FDE8EC73B8699790CF0A19C66AC67FD600792DE4",
      onCall: false,
      blockId: 1,
      apartmentId: 101,
      apartmentNo: 10,
      callState: 2,
      callUserId: 1234
    }
  },
  {
    label: "Call End",
    method: "GET",
    url: `${BASE_URL}/Call/CallEnd`,
    data: {
      deviceUniqueId: "111767E74A27EB4F72DBE674FDE8EC73B8699790CF0A19C66AC67FD600792DE4",
      onCall: false,
      blockId: 1,
      apartmentId: 101,
      apartmentNo: 10,
      callState: 2,
      callUserId: 1234
    }
  },
  
  
  {
    label: "Get User Call Log",
    method: "GET",
    url: `${BASE_URL}/CallLog/GetUserCallLogSimple`,
    data: {
      userId: 1104,
      take: 100
    }
  },
  {
    label: "Get Call Logs",
    method: "POST",
    url: `${BASE_URL}/CallLog/GetCallLogs`,
    data: {
      deviceUniqueId: "111767E74A27EB4F72DBE674FDE8EC73B8699790CF0A19C66AC67FD600792DE4",
      pageNumber: 0,
      pageSize: 10
    }
  },
  {
    label: "Get Call Counts",
    method: "GET",
    url: `${BASE_URL}/CallLog/GetCallCounts`,
    params: {
      deviceUniqueId: "111767E74A27EB4F72DBE674FDE8EC73B8699790CF0A19C66AC67FD600792DE4"
    }
  },
  {
    label: "Confirm Pass",
    method: "POST",
    url: `${BASE_URL}/CallLog/ConfirmPass`,
    data: {
      deviceUniqueId: "111767E74A27EB4F72DBE674FDE8EC73B8699790CF0A19C66AC67FD600792DE4",
      blockId: 1,
      apartmentId: 101
    }
  },
  {
    label: "Get User Device Cameras",
    method: "GET",
    url: `${BASE_URL}/Camera/GetUserDeviceCameras`,
    params: {
      userId: 1104
    }
  },
  {
    label: "Get Device Cameras",
    method: "GET",
    url: `${BASE_URL}/Camera/GetDeviceCameras`,
    params: {
      deviceUniqueId: "111767E74A27EB4F72DBE674FDE8EC73B8699790CF0A19C66AC67FD600792DE4"
    }
  },
  {
    label: "Save Device Camera",
    method: "POST",
    url: `${BASE_URL}/Camera/SaveDeviceCamera`,
    data: [
      {
        deviceUniqueId: "111767E74A27EB4F72DBE674FDE8EC73B8699790CF0A19C66AC67FD600792DE4",
        userName: "barbarosdonmez@gmail.com",
        password: "Aa1234567.",
        ip: "192.168.1.10",
        name: "Kamera 1",
        typeId: 1,
        netatmoId: "abc123",
        accessToken: "${accessToken}",
        refreshToken: "${refreshToken}",
        url: "http://192.168.1.10:8080/video"
      }
    ]
  },
  {
    label: "Update Device Camera",
    method: "POST",
    url: `${BASE_URL}/Camera/UpdateDeviceCamera`,
    data: {
      deviceUniqueId: "111767E74A27EB4F72DBE674FDE8EC73B8699790CF0A19C66AC67FD600792DE4",
      userName: "barbarosdonmez@gmail.com",
      password: "Aa1234567.",
      ip: "192.168.1.10",
      name: "Kamera 1",
      typeId: 1,
      netatmoId: "abc123",
      accessToken: "sample-access-token",
      refreshToken: "sample-refresh-token",
      url: "http://192.168.1.10:8080/video"
    }
  },
  {
    label: "Unmatch Device Camera",
    method: "POST",
    url: `${BASE_URL}/Camera/UnmatchDeviceCamera`,
    data: {
      deviceUniqueId: "111767E74A27EB4F72DBE674FDE8EC73B8699790CF0A19C66AC67FD600792DE4",
      cameras: [
        {
          ip: "192.168.1.10"
        }
      ]
    }
  },
 {
  label: "Get Redirect Data",
  method: "GET",
  url: `${BASE_URL}/Switch/GetRedirectData`,
  params: {
    code: JSON.stringify("XYZ123"),    // string
    region: JSON.stringify("TR"),      // string
    state: JSON.stringify("active")    // string
  },
  queryOnly: true
},

  {
    label: "Change Devices Dealer Bulk",
    method: "POST",
    url: `${BASE_URL}/Dealer/ChangeDevicesDealerBulk`,
    data: {
      deviceIds: [
        "111767E74A27EB4F72DBE674FDE8EC73B8699790CF0A19C66AC67FD600792DE4"
      ],
      newDealerId: 999
    }
  },
  {
    label: "Insert User to Device",
    method: "POST",
    url: `${BASE_URL}/Device/InsertUserToDevice`,
    data: [
      {
        deviceId: 2178,
        userId: 1104
      }
    ]
  },
  {
    label: "Insert Device to User",
    method: "POST",
    url: `${BASE_URL}/Device/InsertDeviceToUser`,
    data: [
      {
        deviceId: 2179,
        userId: 1104
      }
    ]
  },
  {
  label: "Unmatch Device Switch",
  method: "POST",
  url: `${BASE_URL}/Switch/UnmatchDeviceSwitch`,
  params: {
    values: JSON.stringify({
      deviceUniqueId: "111767E74A27EB4F72DBE674FDE8EC73B8699790CF0A19C66AC67FD600792DE4",
      switches: [
        {
          switchId: "SWITCH001",
          outlet: 1
        }
      ]
    })
  },
  queryOnly: true
},

  {
    label: "Set Device Settings",
    method: "POST",
    url: `${BASE_URL}/Device/SetDeviceSettings`,
    data: {
      deviceUniqueId: "111767E74A27EB4F72DBE674FDE8EC73B8699790CF0A19C66AC67FD600792DE4",
      name: "My Device",
      deviceLocationControl: false,
      deviceLocationX: null,
      deviceLocationY: null,
      deviceDistance: null,
      deviceAutoCall: false,
      isEnabled: true,
      busyDescriptionMessage: "Meşgulüm",
      address: "Ankara, Türkiye",
      deviceTimeControl: false,
      calledNotification: true,
      guestNameRequired: true,
      sendMessage: true,
      geoDistance: null,
    }
  },
  {
    label: "Add User To Device",
    method: "POST",
    url: `${BASE_URL}/Device/AddUserToDevice`,
    data: {
      email: "samsung.test@fsitip.com",
      deviceUniqueId: "111767E74A27EB4F72DBE674FDE8EC73B8699790CF0A19C66AC67FD600792DE4",
      isCallable: true,
      shareExpireDate: null,
       
      
      isSwitchControl: true,
      isGeoSwitchControl: false,
      geoSwitchDistance: 100
    }
  },
  {
    label: "Share Device",
    method: "POST",
    url: `${BASE_URL}/Device/ShareDevice`,
    data: {
      email: "redmi.test@fsitip.com",
      deviceUniqueId: "111767E74A27EB4F72DBE674FDE8EC73B8699790CF0A19C66AC67FD600792DE4",
      isCallable: true,
      shareExpireDate: null,

    }
  },
  {
    label: "Set Device State",
    method: "POST",
    url: `${BASE_URL}/Device/SetDeviceState`,
    data: {
      deviceUniqueId: "111767E74A27EB4F72DBE674FDE8EC73B8699790CF0A19C66AC67FD600792DE4",
      isEnabled: true
    }
  },
  {
    label: "Accept Invite",
    method: "POST",
    url: `${BASE_URL}/Device/AcceptInvite`,
    data: {
      deviceUniqueId: "111767E74A27EB4F72DBE674FDE8EC73B8699790CF0A19C66AC67FD600792DE4",
      code: "c=bTlleU84amE%3D",
      isCallable: "true",
      shareExpireDate: null,
      
      isSwitchControl: true,
      isGeoSwitchControl: true,
      geoSwitchDistance: 0
    }
  },
  {
    label: "Create New QR",
    method: "POST",
    url: `${BASE_URL}/Device/CreateNewQR`
  },

  {
    label: "Update Device User",
    method: "POST",
    url: `${BASE_URL}/Device/UpdateDeviceUser`,
    data: [
      {
        id: 1104,
        name: "UTKU",       
        email: "barbarosdonmez@gmail.com",
        isCallable: true,
        shareExpireDate: null,
        isSwitchControl: true,
        isGeoSwitchControl: true,
        geoSwitchDistance: 0
      }
    ]
  },
  {
    label: "Get Family Group",
    method: "GET",
    url: `${BASE_URL}/FamilyGroup/GetFamilyGroup`
  },
  {
    label: "Create Family Group",
    method: "POST",
    url: `${BASE_URL}/FamilyGroup/CreateFamilyGroup`
  },
  {
    label: "Delete Family Group",
    method: "POST",
    url: `${BASE_URL}/FamilyGroup/DeleteFamilyGroup`
  },
  {
    label: "Insert Member To Family Group",
    method: "POST",
    url: `${BASE_URL}/FamilyGroup/InsertMemberToFamilyGroup`,
    data: "redmi.test@fsitip.com"
  },
  {
    label: "Delete Member From Family Group",
    method: "POST",
    url: `${BASE_URL}/FamilyGroup/DeleteMemberFromFamilyGroup`,
    data: "redmi.test@fsitip.com"
  },
  {
    label: "Initialize Checkout Form",
    method: "POST",
    url: `${BASE_URL}/IyziPay/InitializeCheckoutForm`,
    data: {
      price: 100,
      paidPrice: 100,
      currency: "string",
      callbackUrl: "string",
      token: "string",
      buyer: {
        id: 1104,
        name: "utku",
        surname: "fake",
        email: "barbarosdonmez@gmail.com",
        gsmNumber: "1234567890",
        identityNumber: "12345678901",
        subscriptionTypeId: 1,
        subscriptionEndDate: "2025-08-06T07:29:07.458Z",
        isGiftUser: true
      },
      shippingAddressId: 0,
      billingAddressId: 0,
      cart: [
        {
          id: 0,
          productName: "string",
          priceTT: 0,
          priceOther: 0,
          quantity: 0
        }
      ]
    }
  },
  {
    label: "Pay Callback",
    method: "POST",
    url: `${BASE_URL}/IyziPay/PayCallback`,
    headers: {
      "Content-Type": "multipart/form-data"
    },
    data: {
      collections: []
    }
  },
  {
    label: "Initialize Subscription Checkout Form",
    method: "POST",
    url: `${BASE_URL}/IyziPay/InitializeSubscriptionCheckoutForm`,
    headers: {
      "Content-Type": "application/json"
    },
    data: {
      price: 0,
      paidPrice: 0,
      currency: "TRY",
      callbackUrl: "https://test.qring.net/api",
      token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9uYW1lIjoiMTEwNCIsImh0dHA6Ly9zY2hlbWFzLnhtbHNvYXAub3JnL3dzLzIwMDUvMDUvaWRlbnRpdHkvY2xhaW1zL25hbWVpZGVudGlmaWVyIjoiYmFyYmFyb3Nkb25tZXpAZ21haWwuY29tIiwiaHR0cDovL3NjaGVtYXMueG1sc29hcC5vcmcvd3MvMjAwNS8wNS9pZGVudGl0eS9jbGFpbXMvc2lkIjoiMzg2MDYiLCJodHRwOi8vc2NoZW1hcy5taWNyb3NvZnQuY29tL3dzLzIwMDgvMDYvaWRlbnRpdHkvY2xhaW1zL3VzZXJkYXRhIjoie1wiSWRcIjoxMTA0LFwiRW1haWxcIjpcImJhcmJhcm9zZG9ubWV6QGdtYWlsLmNvbVwiLFwiTmFtZVwiOlwiYmFyYmFyb3NcIixcIlN1cm5hbWVcIjpcImTDtm5tZXpcIixcIlVzZXJUeXBlXCI6NCxcIlVzZXJEZXZpY2VzXCI6W3tcIkRldmljZUlkXCI6MTE3OCxcIlVzZXJJZFwiOjExMDR9LHtcIkRldmljZUlkXCI6MTE3OSxcIlVzZXJJZFwiOjExMDR9XSxcIkxhbmd1YWdlXCI6XCJ0clwiLFwic2Vzc2lvbklkXCI6XCIzODYwNlwiLFwiRmFtaWx5R3JvdXBJZFwiOm51bGwsXCJTdWJzY3JpcHRpb25FbmREYXRlXCI6XCIyMDI2LTA4LTE0VDEwOjM0OjIzLjJcIixcIlN1YnNjcmlwdGlvblR5cGVJZFwiOjIsXCJEZWFsZXJJZFwiOjEsXCJJc0dpZnRVc2VyXCI6dHJ1ZX0iLCJzdWIiOiIxMTA0IiwianRpIjoiYmYyYjU5ZjAtYzEwMy00YzExLWIwYWYtNmM5ZGNjMmQ3ODdmIiwicm9vbSI6IioiLCJodHRwOi8vc2NoZW1hcy5taWNyb3NvZnQuY29tL3dzLzIwMDgvMDYvaWRlbnRpdHkvY2xhaW1zL3JvbGUiOiJVc2VyIiwiVXNlclR5cGUiOiI0IiwibmJmIjoxNzU1MDAzODg1LCJleHAiOjE3NTUwOTAyODUsImlzcyI6ImFybmlkbyIsImF1ZCI6ImFybmlkbyJ9.jjJxFTbIvHWL-yxGVDlfwFEqqkTH-2rWcrLjtaU0O2Y",
      buyer: {
        id: 0,
        name: "Barbaros ",
        surname: "Doe",
        email: "barbarosdonmez@gmail.com",
        gsmNumber: "905555555555",
        identityNumber: "12345678901",
        subscriptionTypeId: 1,
        subscriptionEndDate: "2025-12-31T23:59:59.999Z",
        isGiftUser: false
      },
      shippingAddressId: 0,
      billingAddressId: 0,
      subscriptionTypeId: 1,
      isYearly: false
    }
  },
  {
    label: "Subscription Pay Callback",
    method: "POST",
    url: `${BASE_URL}/IyziPay/SubscriptionPayCallback`,
    headers: {
      "Content-Type": "multipart/form-data"
    },
    data: {
      collections: []
    }
  },
  {
    label: "Cancel My Subscription",
    method: "POST",
    url: `${BASE_URL}/IyziPay/CancelMySubscription`
  },
  {
    label: "Get Messages",
    method: "POST",
    url: `${BASE_URL}/Message/GetMessages`,
    data: {
      deviceUniqueId: "111767E74A27EB4F72DBE674FDE8EC73B8699790CF0A19C66AC67FD600792DE4",
      pageNumber: 1,
      pageSize: 10
    }
  },
  {
    label: "Get All Messages",
    method: "POST",
    url: `${BASE_URL}/Message/GetAllMessages`,
    data: {
      pageNumber: 1,
      pageSize: 10
    }
  },
  {
    label: "Insert Message",
    method: "POST",
    url: `${BASE_URL}/Message/InsertMessage`,
    data: {
      id: 0,
      recordDate: new Date().toISOString(),
      deviceUniqueId: "111767E74A27EB4F72DBE674FDE8EC73B8699790CF0A19C66AC67FD600792DE4",
      guestName: "utku fake",
      message: "selam, this is a test message.",
      locationX: 0,
      locationY: 0,
      clientIp: "192.168.1.1",
      blockId: 0,
      apartmentId: 0,
      apartmentNo: 0
    }
  },
  {
    label: "Get My Orders",
    method: "GET",
    url: `${BASE_URL}/Order/GetMyOrders`
  },
  {
    label: "Cancel Order",
    method: "POST",
    url: `${BASE_URL}/Order/CancelOrder`,
    data: {
      orderId: 0
    }
  },
  {
    label: "Get Personal Info",
    method: "GET",
    url: `${BASE_URL}/PersonalInfo/GetPersonalInfo`
  },
  {
  label: "Update Personal Info",
  method: "POST",
  url: `${BASE_URL}/PersonalInfo/UpdatePersonalInfo`,
  data: {
    id: 1104,
    name: "utkucugum",
    surname: "fake",
    email: "barbarosdonmez@gmail.com",
    gsmNumber: "",
    identityNumber: "",
    subscriptionTypeId: 0,
    subscriptionEndDate: "2026-08-06T07:52:27.854Z",
    isGiftUser: false
  }
},
{
  label: "Add Subscription To User",
  method: "POST",
  url: `${BASE_URL}/PersonalInfo/AddSubscriptionToUser`,
  data: {
    id: 483,
    crtr: 1104,
    crtm: "2025-08-06T07:55:46.366Z",
    userId: 1104,
    paymentDate: "2025-08-06T07:55:46.366Z",
    price: 0,
    currency: "TRY",
    state: 4,
    paymentSource: "IOS",
    paymentSourceId: 0,
    subscriptionId: 1,
    subscriptionDuration: 30,
    paymentId: "Armakom-482",
    token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9uYW1lIjoiNDEiLCJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9uYW1laWRlbnRpZmllciI6InV0a3V1QGZhYnJpY29hay5jb20iLCJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9zaWQiOiIzNzY1OSIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvdXNlcmRhdGEiOiJ7XCJJZFwiOjQxLFwiRW1haWxcIjpcInV0a3V1QGZhYnJpY29hay5jb21cIixcIk5hbWVcIjpcInV0a3UgXCIsXCJTdXJuYW1lXCI6XCJmYWtlXCIsXCJVc2VyVHlwZVwiOjQsXCJVc2VyRGV2aWNlc1wiOlt7XCJEZXZpY2VJZFwiOjEwNyxcIlVzZXJJZFwiOjQxfSx7XCJEZXZpY2VJZFwiOjEwOSxcIlVzZXJJZFwiOjQxfV0sXCJMYW5ndWFnZVwiOlwidHJcIixcInNlc3Npb25JZFwiOlwiMzc2NTlcIixcIkZhbWlseUdyb3VwSWRcIjpcIjNjNWUyMmQwLTQ4NTctNGM4YS1hZTA5LTQ3YWMyYjRiNDc4OFwiLFwiU3Vic2NyaXB0aW9uRW5kRGF0ZVwiOlwiMjAyNS0wNi0wOFQxNjoxNzoyNy42MDdcIixcIlN1YnNjcmlwdGlvblR5cGVJZFwiOjEsXCJEZWFsZXJJZFwiOjEsXCJJc0dpZnRVc2VyXCI6ZmFsc2V9Iiwic3ViIjoiNDEiLCJqdGkiOiIwMzY2ZDIyZS1iNzJlLTQ0MTEtYTcyMC01MTY2NWEzYThkZmEiLCJyb29tIjoiKiIsIm5iZiI6MTc1NDQ4ODAxNiwiZXhwIjoxNzU0NTc0NDE2LCJpc3MiOiJhcm5pZG8iLCJhdWQiOiJhcm5pZG8ifQ.Yc48QXqHRwgrfvoVIEUO6dfZXAvev9E-um49rCLiLLw",
    dealerId: "1"
  }
},
{
  label: "Get Subscription History",
  method: "GET",
  url: `${BASE_URL}/PersonalInfo/GetSubscriptionHistory`
},
{
  label: "Insert Subscription History",
  method: "POST",
  url: `${BASE_URL}/SubscriptionHistory/InsertSubscriptionHistory`,
  params: {
    values: JSON.stringify({
      userId: 1104,
      planId: 5,
      startDate: "2025-08-18T00:00:00Z",
      endDate: "2026-08-18T00:00:00Z",
      isActive: true
    })
  },
  queryOnly: true
},
{
  label: "Insert Subscription Package",
  method: "POST",
  url: `${BASE_URL}/SubscriptionPackages/InsertSubscriptionPackage`,
  params: {
    values: JSON.stringify({name: "Premium Plan",
      price: 199.99,
      durationMonths: 12,
      isActive: true
    })
  },
  queryOnly: true
},
{
  label: "Update Subscription Package",
  method: "PUT",
  url: `${BASE_URL}/SubscriptionPackages/UpdateSubscriptionPackage`,
  params: {
    key: JSON.stringify(4), // int (örnek packageId)
    values: JSON.stringify({
      name: "Premium Plan Updated",
      price: 149.99,
      isActive: true
    })
  },
  queryOnly: true
},
{
  label: "Delete Subscription Package",
  method: "POST",
  url: `${BASE_URL}/SubscriptionPackages/DeleteSubscriptionPackage`,
  params: {
    key: JSON.stringify(1) // int (örnek packageId)
  },
  queryOnly: true
},




{
  label: "Get QR Product",
  method: "GET",
  url: `${BASE_URL}/QrProduct/GetQrProduct`
},

{
  label: "Insert Bulk Apartment",
  method: "POST",
  url: `${BASE_URL}/Residence/InsertBulkApartment`,
  data: [
    {
      id: 122,
      apartmentName: "Test Residence",
      blockId: 15,
      blockName: "A Blok",
      isEnabled: true,
      busyDescriptionMessage: "Meşgulüm",
      deviceTimeControl: true,
      apartmentNo: 0,
    }
  ]
},
{
  label: "Add User To Device Residence",
  method: "POST",
  url: `${BASE_URL}/Residence/AddUserToDevice`,
  data: {
    email: "barbarosdonmez@gmail.com",
    deviceUniqueId: "111767E74A27EB4F72DBE674FDE8EC73B8699790CF0A19C66AC67FD600792DE4",
    isCallable: true,
   shareExpireDate: null,
    isSwitchControl: true,
    isGeoSwitchControl: true,
    geoSwitchDistance: 0
  }
},
{
  label: "Set Apartment Settings",
  method: "POST",
  url: `${BASE_URL}/Residence/SetApartmentSettings`,
  data: {
    id: 0,
    deviceUniqueId: "111767E74A27EB4F72DBE674FDE8EC73B8699790CF0A19C66AC67FD600792DE4",
    apartmentName: "1177_QRing.net",
    isEnabled: true,
    busyDescriptionMessage: "Meşgulüm",
    deviceTimeControl: true,
  }
},
{
  label: "Apple Server Notification",
  method: "POST",
  url: `${BASE_URL}/ServerNotification/AppleServerNotification`,
  data: "string"
},
{
  label: "Android Server Notification",
  method: "POST",
  url: `${BASE_URL}/ServerNotification/AndroidServerNotification`,
  data: {
    message: {
      data: "string",
      messageId: "string",
      message_id: "string",
      publishTime: "2025-08-06T12:55:35.91104Z",
      publish_time: "2025-08-06T12:55:35.91104Z"
    },
    subscription: "string"
  }
},
{
  label: "Get User Subscription Packages",
  method: "GET",
  url: `${BASE_URL}/SubscriptionPackages/GetUserSubscriptionPackagesList`
},
{
  label: "Get Site Subscription Packages",
  method: "GET",
  url: `${BASE_URL}/SubscriptionPackages/GetSiteSubscriptionPackagesList`
},
{
  label: "Get All Subscription Packages",
  method: "GET",
  url: `${BASE_URL}/SubscriptionPackages/GetSubscriptionPackagesList`
},
 {
    label: "Send Credit",
    method: "POST",
    url: `${BASE_URL}/Dealer/SendCredit`,
    data: {
      amount: 0,
      dealerId: 0
    }
  },
  {
    label: "Get Device List",
    method: "GET",
    url: `${BASE_URL}/Device/GetDeviceList`
  },
  {
    label: "Get Dealer List",
    method: "GET",
    url: `${BASE_URL}/Dealer/GetDealerList`
  },
  {
    label: "Get Main Dealers List",
    method: "GET",
    url: `${BASE_URL}/Dealer/GetMainDealersList`
  },
  {
    label: "Get Dynamic Report Data",
    method: "GET",
    url: `${BASE_URL}/ReportQueries/GetDynamicReportData`
  },
  {
    label: "Get User List",
    method: "GET",
    url: `${BASE_URL}/User/GetUserList`
  },
  {
    label: "Get Reports",
    method: "GET",
    url: `${BASE_URL}/ReportQueries/GetReports`
  },
{
  label: "Save Device Switch",
  method: "POST",
  url: `${BASE_URL}/Switch/SaveDeviceSwitch`,
  data: [
    {
      switchId: "1002533340",
      switchUserId: 88,
      deviceUniqueId: "111767E74A27EB4F72DBE674FDE8EC73B8699790CF0A19C66AC67FD600792DE4",
      name: "QRing Demo",
      productModel: "CK-BL602-4SW-WH(138)",
      outlet: 0,
      token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9uYW1lIjoiMTEwNCIsImh0dHA6Ly9zY2hlbWFzLnhtbHNvYXAub3JnL3dzLzIwMDUvMDUvaWRlbnRpdHkvY2xhaW1zL25hbWVpZGVudGlmaWVyIjoiYmFyYmFyb3Nkb25tZXpAZ21haWwuY29tIiwiaHR0cDovL3NjaGVtYXMueG1sc29hcC5vcmcvd3MvMjAwNS8wNS9pZGVudGl0eS9jbGFpbXMvc2lkIjoiMzg1OTkiLCJodHRwOi8vc2NoZW1hcy5taWNyb3NvZnQuY29tL3dzLzIwMDgvMDYvaWRlbnRpdHkvY2xhaW1zL3VzZXJkYXRhIjoie1wiSWRcIjoxMTA0LFwiRW1haWxcIjpcImJhcmJhcm9zZG9ubWV6QGdtYWlsLmNvbVwiLFwiTmFtZVwiOlwiYmFyYmFyb3NcIixcIlN1cm5hbWVcIjpcImTDtm5tZXpcIixcIlVzZXJUeXBlXCI6NCxcIlVzZXJEZXZpY2VzXCI6W3tcIkRldmljZUlkXCI6MTE3OCxcIlVzZXJJZFwiOjExMDR9LHtcIkRldmljZUlkXCI6MTE3OSxcIlVzZXJJZFwiOjExMDR9XSxcIkxhbmd1YWdlXCI6XCJ0clwiLFwic2Vzc2lvbklkXCI6XCIzODU5OVwiLFwiRmFtaWx5R3JvdXBJZFwiOm51bGwsXCJTdWJzY3JpcHRpb25FbmREYXRlXCI6XCIyMDI1LTA4LTE0VDEwOjM0OjIzLjJcIixcIlN1YnNjcmlwdGlvblR5cGVJZFwiOjEsXCJEZWFsZXJJZFwiOjEsXCJJc0dpZnRVc2VyXCI6dHJ1ZX0iLCJzdWIiOiIxMTA0IiwianRpIjoiNmEzYzNkMWQtNTAyYS00NmUxLWI3ODctMWVjYmEzZDZiZWYyIiwicm9vbSI6IioiLCJodHRwOi8vc2NoZW1hcy5taWNyb3NvZnQuY29tL3dzLzIwMDgvMDYvaWRlbnRpdHkvY2xhaW1zL3JvbGUiOiJVc2VyIiwiVXNlclR5cGUiOiI0IiwibmJmIjoxNzU1MDAwNDY2LCJleHAiOjE3NTUwODY4NjYsImlzcyI6ImFybmlkbyIsImF1ZCI6ImFybmlkbyJ9.gG0VuJ2HEi8Bnu3DdO4JkT4JAIUHEg4699WCgN04fnA",
      refreshToken: "s3cbfIjXqvkZeWl6Qh1RL1B8LRyPB5bZGFfwF5riu1W67CqYUYgymLPpGXI3vzsTwQYzBl+4OdIVZWW9n+UAkOw==",
      switchTypeId: 1,
      region: "as"
    }
  ]
},
{
  label: "Update Device Switch",
  method: "POST",
  url: `${BASE_URL}/Switch/UpdateDeviceSwitch`,
  data: {
    switchId: "1002533340",
    switchUserId: 88,
    deviceUniqueId: "111767E74A27EB4F72DBE674FDE8EC73B8699790CF0A19C66AC67FD600792DE4",
    name: "QRing Demo",
    productModel: "CK-BL602-4SW-WH(138)",
    outlet: 0,
    token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9uYW1lIjoiMTEwNCIsImh0dHA6Ly9zY2hlbWFzLnhtbHNvYXAub3JnL3dzLzIwMDUvMDUvaWRlbnRpdHkvY2xhaW1zL25hbWVpZGVudGlmaWVyIjoiYmFyYmFyb3Nkb25tZXpAZ21haWwuY29tIiwiaHR0cDovL3NjaGVtYXMueG1sc29hcC5vcmcvd3MvMjAwNS8wNS9pZGVudGl0eS9jbGFpbXMvc2lkIjoiMzg1OTkiLCJodHRwOi8vc2NoZW1hcy5taWNyb3NvZnQuY29tL3dzLzIwMDgvMDYvaWRlbnRpdHkvY2xhaW1zL3VzZXJkYXRhIjoie1wiSWRcIjoxMTA0LFwiRW1haWxcIjpcImJhcmJhcm9zZG9ubWV6QGdtYWlsLmNvbVwiLFwiTmFtZVwiOlwiYmFyYmFyb3NcIixcIlN1cm5hbWVcIjpcImTDtm5tZXpcIixcIlVzZXJUeXBlXCI6NCxcIlVzZXJEZXZpY2VzXCI6W3tcIkRldmljZUlkXCI6MTE3OCxcIlVzZXJJZFwiOjExMDR9LHtcIkRldmljZUlkXCI6MTE3OSxcIlVzZXJJZFwiOjExMDR9XSxcIkxhbmd1YWdlXCI6XCJ0clwiLFwic2Vzc2lvbklkXCI6XCIzODU5OVwiLFwiRmFtaWx5R3JvdXBJZFwiOm51bGwsXCJTdWJzY3JpcHRpb25FbmREYXRlXCI6XCIyMDI1LTA4LTE0VDEwOjM0OjIzLjJcIixcIlN1YnNjcmlwdGlvblR5cGVJZFwiOjEsXCJEZWFsZXJJZFwiOjEsXCJJc0dpZnRVc2VyXCI6dHJ1ZX0iLCJzdWIiOiIxMTA0IiwianRpIjoiNmEzYzNkMWQtNTAyYS00NmUxLWI3ODctMWVjYmEzZDZiZWYyIiwicm9vbSI6IioiLCJodHRwOi8vc2NoZW1hcy5taWNyb3NvZnQuY29tL3dzLzIwMDgvMDYvaWRlbnRpdHkvY2xhaW1zL3JvbGUiOiJVc2VyIiwiVXNlclR5cGUiOiI0IiwibmJmIjoxNzU1MDAwNDY2LCJleHAiOjE3NTUwODY4NjYsImlzcyI6ImFybmlkbyIsImF1ZCI6ImFybmlkbyJ9.gG0VuJ2HEi8Bnu3DdO4JkT4JAIUHEg4699WCgN04fnA",
    refreshToken: "s3cbfIjXqvkZeWl6Qh1RL1B8LRyPB5bZGFfwF5riu1W67CqYUYgymLPpGXI3vzsTwQYzBl+4OdIVZWW9n+UAkOw==",
    switchTypeId: 1,
    region: "as"
  }
},
{
  label: "Set Switch Status",
  method: "POST",
  url: `${BASE_URL}/Switch/SetSwitchStatus`,
  data: {
    deviceUniqueId: "111767E74A27EB4F72DBE674FDE8EC73B8699790CF0A19C66AC67FD600792DE4",
    switchId: "1002533340",
    outlet: 0,
    latitude: 0,
    longitude: 0
  }
},
{
  label: "Get User Device Switches",
  method: "GET",
  url: `${BASE_URL}/Switch/GetUserDeviceSwitches`,
  params: {
    userId: JSON.stringify(123) // int (örnek userId)
  },
  queryOnly: true
},
{
  label: "Get Device Switches",
  method: "GET",
  url: `${BASE_URL}/Switch/GetDeviceSwitches`,
  params: {
    deviceUniqueId: JSON.stringify("111767E74A27EB4F72DBE674FDE8EC73B8699790CF0A19C66AC67FD600792DE4") // string (örnek deviceUniqueId)
  },
  queryOnly: true
},




{
  label: "Insert New User",
  method: "POST",
  url: `${BASE_URL}/User/InsertNewUser`,
  data: {
    
    name: "barbaros",
    email: "barbaros@fabricoak.com",
    password: "Aa123456.",
    userType: 4,
    state: 1,
    surname: "fake",
    language: "tr",
    subscriptionTypeId: 1,
    dealerId: 0,
    isGiftUser: true,
  }
},
{
  label: "Insert User",
  method: "POST",
  url: `${BASE_URL}/User/InsertUser`,
  params: {
    values: JSON.stringify({
      username: "newuser",
      password: "P@ssw0rd",
      email: "newuser@example.com",
      phone: "+905551112233",
      role: "User",
      isActive: true
    })
  },
  queryOnly: true
},

{
  label: "Insert New User (Mobile)",
  method: "POST",
  url: `${BASE_URL}/User/InsertNewUserMobile`,
  data: {
    id: 1105,
    name: "barbaros",
    email: "barbarosdonmezz@hotmail.com",
    password: "Aa123456.",
    phoneNumber: "string",
    userType: 4,
    state: 1,
    surname: "dönmez",
    language: "en",
    subscriptionTypeId: 2,
    subscriptionEndDate: "2025-08-07T06:48:01.735Z",
    identityNumber: "string",
    familyGroupId: "5d63f4da-84d9-4c40-9286-8376a9b159aa",
    dealerId: 1,
    isGiftUser: true,
    userDevices: [
      {
        deviceId: 0,
        userId: 0
      }
    ]
  }
},

{
  label: "Update User (Mobile)",
  method: "POST",
  url: `${BASE_URL}/User/UpdateUserMobile`,
  data: {
    id: 1104,
    name: "barbaros",
    email: "barbarosdonmez@gmail.com",
    password: "Aa1234567.",
    phoneNumber: "string",
    userType: 0,
    state: 0,
    surname: "fake",
    language: "en",
    subscriptionTypeId: 4,
    subscriptionEndDate: "2031-08-07T06:49:05.511Z",
    identityNumber: "string",
    familyGroupId: "5d63f4da-84d9-4c40-9286-8376a9b159aa",
    dealerId: 0,
    isGiftUser: true,
    userDevices: [
      {
        deviceId: 0,
        userId: 0
      }
    ]
  }
},
{
  label: "Delete User Mobile",
  method: "POST",
  url: `${BASE_URL}/User/DeleteUserMobile`,
  params: {
    userId: 2122 // int (örnek userId)
  },
  queryOnly: true
},

{
  label: "Insert User FCM Token",
  method: "POST",
  url: `${BASE_URL}/User/InsertUserFcmToken`,
  data: {
    userId: 1104,
    token: "dPOVDsShikOaqePchoVrzV:APA91bGg6MG-52EFb3zV89o74haaWtoxV8YwtayEQTFOYvnWzFLhSQfArFxZt5sUdWY1cO2CroqdbteYn7fCWYa83SOmFIqTsMXUxNUXmzUjVLgPEZSfVxA",
    isProd: true,
    deviceType: 1
  }
},
{
  label: "Delete User FCM Token",
  method: "POST",
  url: `${BASE_URL}/User/DeleteUserFcmToken`,
  data: {
    userId: 1104,
    token: "dPOVDsShikOaqePchoVrzV:APA91bGg6MG-52EFb3zV89o74haaWtoxV8YwtayEQTFOYvnWzFLhSQfArFxZt5sUdWY1cO2CroqdbteYn7fCWYa83SOmFIqTsMXUxNUXmzUjVLgPEZSfVxA",
    isProd: true,
    deviceType: 1
  }
},
{
  label: "Add VoIP Token",
  method: "POST",
  url: `${BASE_URL}/User/AddVoipToken`,
  data: {
    userId: 1104,
    token: "055bf1e1666d3a3193f3d28e5854b0309b9c3017423c67d28bbe7eac4b860413",
    isProd: true,
    deviceType: 1
  }
},

{
  label: "Delete VoIP Token",
  method: "POST",
  url: `${BASE_URL}/User/DeleteVoipToken`,
  data: {
    userId: 1104,
    token: "055bf1e1666d3a3193f3d28e5854b0309b9c3017423c67d28bbe7eac4b860413",
    isProd: true,
    deviceType: 1
  }
},
  {
  label: "Insert Dealer",
  method: "POST",
  url: "https://test.qring.net/api/Dealer/InsertDealer",
  params: {
    values: JSON.stringify({
      // zorunlu alanları buraya doldur
      dealerName: "Armongate",
      phone: "05321234567",
      email: "bayi@example.com",
      address: "Adres satırı",
      isActive: true
    })
  }
},
{
  label: "Get Device Users",
  method: "GET",
  url: "https://test.qring.net/api/Device/GetDeviceUsers",
  params: {
    deviceuniqueId: "111767E74A27EB4F72DBE674FDE8EC73B8699790CF0A19C66AC67FD600792DE4"// kullanacağın cihaz id
  }
},
{
  label: "Get Device",
  method: "GET",
  url: `${BASE_URL}/Device/GetDevice`,
  params: {
    deviceUniqueId: "111767E74A27EB4F72DBE674FDE8EC73B8699790CF0A19C66AC67FD600792DE4" // string (örnek değer)
  },
  queryOnly: true // 🔸 sadece query string kullanılıyor
},

{
  label: "Get User Devices",
  method: "GET",
  url: "https://test.qring.net/api/Device/GetUserDevices",
  params: {
    userId: 1104 // buraya istediğin kullanıcı id
  }
},
{
  label: "Get User With ID",
  method: "GET",
  url: `${BASE_URL}/User/GetUserWithID`,
  params: {
    userId: JSON.stringify(123) // int (örnek userId)
  },
  queryOnly: true
},

{
  label: "Get User Devices Simple",
  method: "GET",
  url: `${BASE_URL}/Device/GetUserDevicesSimple`,
  params: {
    userId: 123   // int (örnek değer)
  },
  queryOnly: true // 🔸 sadece query string ile gitsin, body YOK
},
{
  label: "Get Users By Apartment",
  method: "GET",
  url: `${BASE_URL}/Device/GetUsersByApartment`,
  params: {
    blockId: JSON.stringify(15),      // int (örnek değer)
    apartmentId: JSON.stringify(122) // int (örnek değer)
  },
  queryOnly: true
},
{
  label: "Get Users By Apartment No",
  method: "GET",
  url: `${BASE_URL}/Device/GetUsersByApartmentNo`,
  params: {
    blockId: JSON.stringify(1),   // int
    apartmentNo: JSON.stringify(10) // int
  },
  queryOnly: true
},
{
  label: "Get Order Items",
  method: "GET",
  url: `${BASE_URL}/Order/GetOrderItems`,
  params: {
    key: JSON.stringify(1001) // int (örnek sipariş ID'si)
  },
  queryOnly: true
},







{
  label: "Insert Dealer Credit",
  method: "POST",
  url: "https://test.qring.net/api/Dealer/InsertDealerCredit",
  params: {
    values: JSON.stringify({
      dealerId: 123,        // zorunluysa bayi id
      creditLimit: 50000,   // örnek limit
      currency: "TRY",
      isActive: true,
      // opsiyoneller:
      startDate: "2025-08-15T00:00:00",
      endDate: null,
      note: "Limit tanımı"
    })
  }
},
{
  label: "Get Mobile Free Trial Report",
  method: "GET",
  url: `${BASE_URL}/Reports/GetMobileFreeTrialReport`,
  params: {
    startDate: JSON.stringify("2025-08-01T00:00:00Z"), // ISO 8601 format
    endDate: JSON.stringify("2025-08-18T23:59:59Z")   // ISO 8601 format
  },
  queryOnly: true
},
{
  label: "Get Gift Report",
  method: "GET",
  url: `${BASE_URL}/Reports/GetGiftReport`,
  params: {
    startDate: JSON.stringify("2025-08-01T00:00:00Z"), // ISO 8601
    endDate: JSON.stringify("2025-08-18T23:59:59Z")   // ISO 8601
  },
  queryOnly: true
},


{
  label: "Generate Call QR",
  method: "GET",
  url: `${BASE_URL}/Qr/GenerateCallQr`,
  params: {
    deviceUniqueId: JSON.stringify("111767E74A27EB4F72DBE674FDE8EC73B8699790CF0A19C66AC67FD600792DE4") // string (örnek cihaz ID)
  },
  queryOnly: true
},




{ label: "Delete Dealer",
   method: "DELETE",
   url: `${BASE_URL}/Dealer/DeleteDealer`,
   params: { key: 8 }
},
 {
    label: "Update Dealer (PUT + query)",
    method: "PUT",
    url: `${BASE_URL}/Dealer/UpdateDealer`,
    // 🔹 body YOK; sadece query string
    params: {
      key: 123,                            // int
      values: "name=Foo;isActive=true"     // backend nasıl bekliyorsa
      // alternatif: values: JSON.stringify({ name: "Foo", isActive: true })
    },
    queryOnly: true,        // 🔸 body göndermeyi KAPAT
    // addCallParam: true    // (İSTERSEN) ?call=false gibi sabit parametre eklemek için
  },
  {
  label: "Delete Dealer (DELETE+query)",
  method: "DELETE",
  url: `${BASE_URL}/Dealer/DeleteDealer`,
  params: {
    key: 8 // ❗ gerçek, var olan bir dealer ID gir
  },
  queryOnly: true // body gönderme
},
{
  label: "Get Device User List",
  method: "GET",
  url: `${BASE_URL}/Device/GetDeviceUserList`,
  params: {
    deviceId: JSON.stringify() // int (örnek değer)
  },
  queryOnly: true
},

{
  label: "Insert Device",
  method: "POST",
  url: `${BASE_URL}/Device/InsertDevice`,
  params: {
    values: JSON.stringify({
      name: "NewDevice",
      deviceConnectionId: 123,
      deviceLocationX: 39.92,
      deviceLocationY: 32.85
    })
  },
  queryOnly: true
},
/*{
  label: "Delete User From Device",
  method: "POST",
  url: `${BASE_URL}/Device/DeleteUserFromDevice`,
  params: {
    DeviceId: JSON.stringify(123), // int
    UserId: JSON.stringify(456)    // int
  },
  queryOnly: true
},*/
{
  label: "Update Caller Name",
  method: "PUT",
  url: `${BASE_URL}/CallLog/UpdateCallerName`,
  params: {
    key: 123,
    values: JSON.stringify({ callerName: "Yeni İsim" })
  },
  queryOnly: true
},
{
  label: "Update Device",
  method: "PUT",
  url: `${BASE_URL}/Device/UpdateDevice`,
  params: {
    key: 84,
    values: JSON.stringify({ name: "mEHMET", isActive: true })
  },
  queryOnly: true
},
{
  label: "Delete Device User",
  method: "DELETE",
  url: `${BASE_URL}/Device/DeleteDeviceUser`,
  params: {
    id: 1
  },
  queryOnly: true
},
{
  label: "Delete Message",
  method: "DELETE",
  url: `${BASE_URL}/Message/DeleteMessage`,
  params: {
    key: 123
  },
  queryOnly: true
},
{
  label: "Update Order",
  method: "PUT",
  url: `${BASE_URL}/Order/UpdateOrder`,
  params: {
    key: 123,
    values: JSON.stringify({ status: "Completed", note: "Teslim edildi" })
  },
  queryOnly: true
},
{
  label: "Insert Qr Product",
  method: "POST",
  url: "https://test.qring.net/api/QrProduct/InsertQrProduct",
 params: {
    values: JSON.stringify({ productName: "Gold", priceTR: 119.99 })
  },
  queryOnly: true
},

{
  label: "Update QR Product",
  method: "PUT",
  url: `${BASE_URL}/QrProduct/UpdateQrProduct`,
  params: {
    key: 10,
    values: JSON.stringify({ productName: "Silver", priceTR: 1119.99})
  },
  queryOnly: true
},
{
  label: "Delete QR Product",
  method: "DELETE",
  url: `${BASE_URL}/QrProduct/DeleteQrProduct`,
  params: {
    key: 9
  },
  queryOnly: true
},
{
  label: "Insert Block",
  method: "POST",
  url: "https://test.qring.net/api/Residence/InsertBlock",
  params: {
    values:  JSON.stringify({ deviceId: 2191, BlockName: "B Block"})
  }
},
{
  label: "Get Block List",
  method: "GET",
  url: `${BASE_URL}/Residence/GetBlockList`,
  params: {
    deviceId: JSON.stringify(123) // int (örnek deviceId)
  },
  queryOnly: true
},
{
  label: "Get Apartment List",
  method: "GET",
  url: `${BASE_URL}/Residence/GetApartmentList`,
  params: {
    deviceId: JSON.stringify(123) // int (örnek deviceId)
  },
  queryOnly: true
},
{
  label: "Get Apartment Users",
  method: "GET",
  url: `${BASE_URL}/Residence/GetApartmentUsers`,
  params: {
    apartmentId: JSON.stringify(101) // int (örnek apartmentId)
  },
  queryOnly: true
},
{
  label: "Is User Officer In Residence",
  method: "GET",
  url: `${BASE_URL}/Residence/IsUserOfficerInResidence`,
  params: {
    deviceId: JSON.stringify(123) // int (örnek deviceId)
  },
  queryOnly: true
},


{
  label: "Insert Apartment",
  method: "POST",
  url: "https://test.qring.net/api/Residence/InsertApartment",
  params: {
    values: JSON.stringify({ deviceId: 2191 , blockId:31 ,  apartmentName: "Daire 2"})
  }
},
{
  label: "Insert Apartment User",
  method: "POST",
  url: "https://test.qring.net/api/Residence/InsertApartmentUser",
  params: {
    values: JSON.stringify({ deviceId: 2191 , blockId:31 ,  apartmentId:1136 , userId: 1104 , email: "barbarosdonmez@gmail.com"})
  }
  },


{
  label: "Update Block",
  method: "PUT",
  url: `${BASE_URL}/Residence/UpdateBlock`,
  params: {
    key: 1,
   values: JSON.stringify({ BlockName: "BarboBlok"})
  },
  queryOnly: true
},
{
  label: "Update Apartment",
  method: "PUT",
  url: `${BASE_URL}/Residence/UpdateApartment`,
  params: {
    key: 1,
    values: "example"
  },
  queryOnly: true
},
{
  label: "Delete Block",
  method: "DELETE",
  url: "https://test.qring.net/api/Residence/DeleteBlock",
  params: {
    key: 31// Buraya silmek istediğin block'un ID'sini gir
  }
},
{
  label: "Delete Apartment",
  method: "DELETE",
  url: "https://test.qring.net/api/Residence/DeleteApartment",
  params: {
    key: 1136 // Buraya silmek istediğin apartment ID'sini gir
  }
},
{
  label: "Delete Apartment User",
  method: "DELETE",
  url: "https://test.qring.net/api/Residence/DeleteApartmentUser",
  params: {
    key: 49 // Buraya silmek istediğin kullanıcı ID'sini gir
  }
},
{
  label: "Check Active Subscription",
  method: "GET",
  url: `${BASE_URL}/SubscriptionHistory/CheckActiveSubscription`,
  queryOnly: true
},

{
  label: "Delete Subscription History",
  method: "DELETE",
  url: `${BASE_URL}/SubscriptionHistory/DeleteSubscriptionHistory`,
  params: {
    key: 123
  },
  queryOnly: true
},
{
  label: "Update Subscription Package",
  method: "PUT",
  url: `${BASE_URL}/SubscriptionPackages/UpdateSubscriptionPackage`,
  params: {
    key: 1104,
    values: "newValue"
  },
  queryOnly: true
},
{
  label: "Update User",
  method: "PUT",
  url: `${BASE_URL}/User/UpdateUser`,
  params: {
    key: 1,
    values: "newValue"
  },
  queryOnly: true
},
{
  label: "Delete User",
  method: "DELETE",
  url: `${BASE_URL}/User/DeleteUser`,
  params: {
    key: 2122
  },
  queryOnly: true
},
{
  label: "Confirm Pass With Id",
  method: "POST",
  url: "https://test.qring.net/api/CallLog/ConfirmPassWithId"
},

{
  label: "Get User Call Log Simple",
  method: "GET",
  url: "https://test.qring.net/api/CallLog/GetUserCallLogSimple",
  params: {
    values: JSON.stringify({ 
      userId: 1104,   // kendi userId'ni gir
      take: 100
    })
  }
},

{
  label: "Update User Language",
  method: "POST",
  url: `${BASE_URL}/User/UpdateUserLanguage`,
  data: {
    id: 1104,
    name: "barbaros ",
    email: "barbarosdonmez@hotmail.com",
    password: "Aa123456.",
    phoneNumber: "string",
    userType: 4,
    state: 1,
    surname: "fake",
    language: "tr",
    subscriptionTypeId: 2,
    subscriptionEndDate: "2025-08-07T06:55:50.176Z",
    identityNumber: "string",
    familyGroupId: "5d63f4da-84d9-4c40-9286-8376a9b159aa",
    dealerId: 1,
    isGiftUser: true,
    userDevices: [
      {
        deviceId: 0,
        userId: 0
      }
    ]
  },
}

];

export default endpoints;
