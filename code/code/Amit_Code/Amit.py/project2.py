import qrcode

#Taking UPI ID as a inpute

upi_id = input("Enter UPI ID :-  ")


#upi://pay?pa=UPI_ID&pn=name&am=amount&cu=currency&tn=message


#Defining the payment url based on the upi and payment app

phonepe_url = f'upi://?pa={upi_id}&pn=Recipient%Name&mc=1234'
paytm_url = f'upi://?pa={upi_id}&pn=Recipient%Name&mc=1234'
googlepe_url = f'upi://?pa={upi_id}&pn=Recipient%Name&mc=1234'

#create qr codes for each payment app
phonepe_qr = qrcode.make(phonepe_url)
paytm_qr =qrcode.make(paytm_url)
googlepay_qr = qrcode.make(googlepe_url)

# save qr as image fille
phonepe_qr.save('phonpe_qr png')
paytm_qr.save('paytm_qr png')
googlepay_qr.save('googlepe_qr png')

#display the qr code (you may need to install pillow library)
phonepe_qr.show()
paytm_qr.show()
googlepay_qr.show()